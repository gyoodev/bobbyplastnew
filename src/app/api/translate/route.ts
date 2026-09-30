import { NextResponse } from 'next/server';
import { ai } from '@/ai/genkit';

// In-memory server cache to avoid redundant network requests
const serverCache = new Map<string, string>();

function getCacheKey(text: string, targetLang: string): string {
  return `${targetLang.toUpperCase()}:::${text.trim()}`;
}

// Decode HTML entities returned by MyMemory (e.g. &#39;, &quot;, &amp;)
function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

// Normalize incoming target language into MyMemory ISO 639-1 code
function normalizeTargetLang(targetLang: string): { code: 'en' | 'nl'; name: string } {
  const upper = (targetLang || 'EN').toUpperCase().trim();
  if (upper.startsWith('NL')) {
    return { code: 'nl', name: 'Dutch (Nederlands)' };
  }
  return { code: 'en', name: 'British English' };
}

// Fetch single translation from MyMemory API (https://mymemory.translated.net/doc/spec.php)
async function fetchMyMemoryTranslation(text: string, targetCode: 'en' | 'nl'): Promise<string | null> {
  // MyMemory GET requests have a recommended character limit around 450-500 chars
  if (text.length > 450) {
    return null; // Delegate large texts directly to Gemini fallback
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=bg|${targetCode}&de=bobbyplast@gmail.com&mt=1`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();

    if (data.quotaFinished) {
      console.warn('MyMemory daily quota finished, falling back to Gemini.');
      return null;
    }

    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      let translated = data.responseData.translatedText.trim();
      
      // Check for MyMemory warning strings
      if (
        translated.startsWith('MYMEMORY WARNING:') ||
        translated.includes('QUERY LENGTH LIMIT EXCEEDED') ||
        translated.includes('YOU USED ALL AVAILABLE FREE TRANSLATIONS')
      ) {
        console.warn('MyMemory warning detected:', translated);
        return null;
      }

      return decodeHtmlEntities(translated);
    }

    return null;
  } catch (error) {
    console.warn(`MyMemory request failed for text "${text.slice(0, 30)}...":`, error);
    return null;
  }
}

// Concurrency helper for micro-batches
async function mapConcurrent<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, idx: number) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let currentIndex = 0;

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (currentIndex < items.length) {
      const idx = currentIndex++;
      results[idx] = await fn(items[idx], idx);
    }
  });

  await Promise.all(workers);
  return results;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { texts, targetLang = 'EN', sourceLang = 'BG' } = body;

    if (!texts || !Array.isArray(texts) || texts.length === 0) {
      return NextResponse.json({ translations: [] });
    }

    const { code: targetCode, name: targetLangName } = normalizeTargetLang(targetLang);

    const results: string[] = new Array(texts.length).fill('');
    const missingIndices: number[] = [];
    const missingTexts: string[] = [];

    // 1. Check in-memory server cache first
    texts.forEach((text: string, idx: number) => {
      const trimmed = (text || '').trim();
      if (!trimmed) {
        results[idx] = text;
        return;
      }
      const key = getCacheKey(trimmed, targetCode);
      if (serverCache.has(key)) {
        results[idx] = serverCache.get(key)!;
      } else {
        missingIndices.push(idx);
        missingTexts.push(trimmed);
      }
    });

    // If all requested texts were already cached, return immediately
    if (missingTexts.length === 0) {
      return NextResponse.json({ translations: results, cached: true });
    }

    // 2. Query MyMemory API with concurrency control (max 5 parallel calls)
    const myMemoryResults = await mapConcurrent(missingTexts, 5, async (text) => {
      return fetchMyMemoryTranslation(text, targetCode);
    });

    // 3. Identify any failed items to fall back to Gemini
    const fallbackIndices: number[] = [];
    const fallbackTexts: string[] = [];

    missingTexts.forEach((text, i) => {
      const translated = myMemoryResults[i];
      if (translated) {
        const originalIdx = missingIndices[i];
        results[originalIdx] = translated;
        serverCache.set(getCacheKey(text, targetCode), translated);
      } else {
        fallbackIndices.push(i);
        fallbackTexts.push(text);
      }
    });

    // 4. Gemini AI Fallback for any items that failed or exceeded MyMemory limits
    if (fallbackTexts.length > 0) {
      try {
        const geminiPrompt = `You are an expert Bulgarian-to-${targetLangName} architectural and construction manufacturing translator for BobbyPlast (PVC and Aluminum windows, doors, facades, glazing).
Translate the following array of Bulgarian texts into clear, professional, modern ${targetLangName}.
Preserve technical terms and brand names (e.g. PVC, Aluminum, RAL, Schüco, Aluplast, Rehau, Profilink, Alumil, Hebe-Schiebe, chamber, glazing).
Return strictly a valid JSON array of strings in the exact same order and length as the input.
Do NOT enclose the JSON in markdown code blocks or add any additional commentary.

Input JSON Array:
${JSON.stringify(fallbackTexts)}`;

        const response = await ai.generate({ prompt: geminiPrompt });
        const textOutput = (response.text || '').trim();
        const cleaned = textOutput
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/```\s*$/i, '')
          .trim();

        const parsed = JSON.parse(cleaned);
        if (Array.isArray(parsed) && parsed.length === fallbackTexts.length) {
          fallbackIndices.forEach((missingIdx, i) => {
            const originalIdx = missingIndices[missingIdx];
            const translated = String(parsed[i]);
            results[originalIdx] = translated;
            serverCache.set(getCacheKey(fallbackTexts[i], targetCode), translated);
          });
        }
      } catch (geminiErr: any) {
        console.error('Gemini fallback translation failed:', geminiErr?.message || geminiErr);
        // Fallback to original text if both MyMemory and Gemini fail
        fallbackIndices.forEach((missingIdx, i) => {
          const originalIdx = missingIndices[missingIdx];
          results[originalIdx] = fallbackTexts[i];
        });
      }
    }

    return NextResponse.json({
      translations: results,
      provider: fallbackTexts.length === 0 ? 'MyMemory' : 'MyMemory+Gemini',
      cachedCount: texts.length - missingTexts.length,
    });
  } catch (error: any) {
    console.error('Translation route error:', error);
    return NextResponse.json(
      { message: 'Translation failed', error: error?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}
