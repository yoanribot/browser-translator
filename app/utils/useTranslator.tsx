"use client";

import { useCallback } from "react";
import { Translator } from "./Translator";

export const useTranslator = () => {
  const translator = new Translator();

  const translate = useCallback(
    async (text: string, _from: string, _to: string): Promise<string> => {
      try {
        return translator.translate(text, _from, _to);
      } catch (error) {
        console.error("Translation error:", error);
        return text;
      }
    },
    []
  );

  const checkAPISupport = useCallback((): boolean => {
    if (typeof window === "undefined") {
      return false; // Server-side, APIs not available
    }

    const hasNativeTranslationAPI = "Translator" in window;
    const hasNativeDetectorApi = "LanguageDetector" in window;

    return hasNativeTranslationAPI && hasNativeDetectorApi;
  }, []);

  return {
    checkAPISupport,
    translate,
  };
};
