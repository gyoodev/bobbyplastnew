import { NextResponse } from 'next/server';
import * as deepl from 'deepl-node';
import { ai } from '@/ai/genkit';

// In-memory server cache to prevent redundant API calls
const serverCache = new Map<string, string>();

function getCacheKey(text: string, targetLang: string): string {
  return `${targetLang.toUpperCase()}:::${text.trim()}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { texts, targetLang = 'EN-GB', sourceLang = 'BG' } = body;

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
      return NextResponse.json({ translations: results });
    }

    let translatedBatch: string[] = [];
    let usedProvider = 'none';

    // 2. Try Primary: DeepL API
    const authKey = process.env.DEEPL_API_KEY;
    if (authKey && authKey.trim() !== '') {
      try {
        const translator = new deepl.Translator(authKey);
        // DeepL expects 'en-GB' or 'en-US' for English target
        const deeplTarget = targetLang.toUpperCase().startsWith('EN') ? 'en-GB' : (targetLang.toLowerCase() as deepl.TargetLanguageCode);
        const deeplResult = await translator.translateText(
          missingTexts,
          sourceLang.toLowerCase() as deepl.SourceLanguageCode,
          deeplTarget as deepl.TargetLanguageCode
        );

        translatedBatch = Array.isArray(deeplResult)
          ? deeplResult.map(r => r.text)
          : [deeplResult.text];
        usedProvider = 'DeepL';
      } catch (deeplErr: any) {
        console.warn('DeepL API failed, activating Gemini AI fallback:', deeplErr?.message || deeplErr);
      }
    }

    // 3. Fallback: Google Gemini AI (via Genkit)
    if (translatedBatch.length === 0 && process.env.GEMINI_API_KEY) {
      try {
        const geminiPrompt = `You are an expert Bulgarian-to-English architectural and construction manufacturing translator for BobbyPlast.
Translate the following array of Bulgarian texts into clear, professional, modern English.
Preserve architectural terms (e.g. PVC, Aluminum, RAL, Schüco, Alumil, Rehau, Hebe-Schiebe, chamber, glazing).
Return strictly a valid JSON array of strings in the exact same order and length. Do NOT enclose in markdown code block ticks.

Texts to translate:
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
          usedProvider = 'Gemini';
        }
      } catch (geminiErr: any) {
        console.error('Gemini fallback translation failed:', geminiErr?.message || geminiErr);
      }
    }

    // 4. Fill in results and populate cache
    missingIndices.forEach((originalIdx, i) => {
      const translated = translatedBatch[i] || missingTexts[i];
      results[originalIdx] = translated;
      const key = getCacheKey(missingTexts[i], targetLang);
      serverCache.set(key, translated);
    });

    return NextResponse.json({
      translations: results,
      provider: usedProvider,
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
