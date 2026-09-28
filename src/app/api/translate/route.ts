import { NextResponse } from 'next/server';
import { ai } from '@/ai/genkit';

// In-memory server cache to prevent redundant Gemini API calls
const serverCache = new Map<string, string>();

function getCacheKey(text: string, targetLang: string): string {
  return `${targetLang.toUpperCase()}:::${text.trim()}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { texts, targetLang = 'EN', sourceLang = 'BG' } = body;

    if (!texts || !Array.isArray(texts) || texts.length === 0) {
      return NextResponse.json({ translations: [] });
    }

    const results: string[] = new Array(texts.length).fill('');
    const missingIndices: number[] = [];
    const missingTexts: string[] = [];

    // 1. Check server-side memory cache first
    texts.forEach((text: string, idx: number) => {
      const trimmed = (text || '').trim();
      if (!trimmed) {
        results[idx] = text;
        return;
      }
      const key = getCacheKey(trimmed, targetLang);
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

    let translatedBatch: string[] = [];

    // 2. Translate missing texts exclusively using Google Gemini AI
    try {
      const isEnglish = targetLang.toUpperCase().startsWith('EN');
      const targetLangName = isEnglish ? 'British English' : targetLang;

      const geminiPrompt = `You are an expert Bulgarian-to-English architectural and construction manufacturing translator for BobbyPlast (PVC and Aluminum windows, doors, facades, glazing).
Translate the following array of Bulgarian texts into clear, professional, modern ${targetLangName}.
Preserve technical and brand names (e.g. PVC, Aluminum, RAL, Schüco, Aluplast, Rehau, Profilink, Alumil, Hebe-Schiebe, chamber, glazing).
Return strictly a valid JSON array of strings in the exact same order and length as the input.
Do NOT enclose the JSON in markdown code blocks or add any additional commentary.

Input JSON Array:
${JSON.stringify(missingTexts)}`;

      const response = await ai.generate({ prompt: geminiPrompt });
      const textOutput = (response.text || '').trim();
      const cleaned = textOutput
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();

      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length === missingTexts.length) {
        translatedBatch = parsed.map(item => String(item));
      } else {
        console.warn('Gemini response array length mismatch. Fallback to individual items.');
      }
    } catch (geminiErr: any) {
      console.error('Gemini translation failed:', geminiErr?.message || geminiErr);
    }

    // 3. Fill in results and populate cache
    missingIndices.forEach((originalIdx, i) => {
      const translated = translatedBatch[i] || missingTexts[i];
      results[originalIdx] = translated;
      const key = getCacheKey(missingTexts[i], targetLang);
      serverCache.set(key, translated);
    });

    return NextResponse.json({
      translations: results,
      provider: 'Gemini',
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
