"use client";

import { useCallback } from "react";
import { Translator } from "./Translator";

const supportedLanguages = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
] as const;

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

  const detectLanguage = useCallback(async (text: string): Promise<string> => {
    try {
      if (text.trim().length === 0) {
        return "unknown";
      }

      const detector = await window.LanguageDetector.create({
        expectedInputLanguages: [
          ...supportedLanguages.map((lang) => lang.code),
        ],
      });

      const languageDetection = await detector.detect(text);
      const { detectedLanguage, confidence } = languageDetection[0];

      console.log(
        `Detected language ${detectedLanguage} with a confidence of ${confidence}`
      );

      return detectedLanguage;
    } catch (error) {
      console.error("Language detection error:", error);
      return "unknown";
    }
  }, []);

  return {
    checkAPISupport,
    translate,
    detectLanguage,
  };
};
