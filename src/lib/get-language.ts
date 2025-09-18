
import { headers } from "next/headers";
import { Language } from "./types";

export function getLanguage(): Language {
  const headersList = headers();
  // This is a simplified way to get language.
  // In a real app, you might use a library like 'accept-language-parser'
  // or check for a cookie/user preference.
  const acceptLanguage = headersList.get("accept-language");
  if (acceptLanguage?.startsWith("bg")) {
    return "BG";
  }
  return "EN";
}
