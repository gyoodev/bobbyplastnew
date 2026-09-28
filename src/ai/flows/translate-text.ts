'use server';
/**
 * @fileOverview A text translation AI agent using Google Gemini.
 *
 * This file provides a translation service using Google Gemini AI.
 *
 * - translateText - A function that translates text.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLang: z.string().describe('The target language (e.g., "BG", "EN").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;

export async function translateText(
  input: TranslateTextInput
): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async ({ text, targetLang }) => {
    if (!text || !text.trim()) {
      return { translatedText: "" };
    }

    try {
      const isEnglish = targetLang.toUpperCase().startsWith('EN');
      const targetLangName = isEnglish ? 'British English' : targetLang;

      const geminiPrompt = `You are a professional architectural and window/door manufacturing translator for BobbyPlast.
Translate the following text into ${targetLangName}.
Preserve technical terms, dimensions, and brand names (e.g. PVC, Aluminum, RAL, Schüco, Aluplast, Rehau, Profilink, Alumil, Hebe-Schiebe, chamber, glazing).
Return ONLY the direct translation without any explanation, markdown formatting, or prefix:

${text}`;

      const response = await ai.generate({ prompt: geminiPrompt });
      const translatedText = (response.text || '').trim();
      if (translatedText) {
        return { translatedText };
      }
    } catch (geminiErr: any) {
      console.error("Gemini translation failed:", geminiErr?.message || geminiErr);
    }

    return { translatedText: text };
  }
);
