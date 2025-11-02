export declare global {
  interface Window {
    LanguageDetector: {
      getAvailableLanguages(): Promise<string[]>;
    };
    Translator: {
      availability({
        sourceLanguage,
        targetLanguage,
      }: {
        sourceLanguage: string;
        targetLanguage: string;
      }): Promise<string>;
      create({}): Promise<Window.Translator>;
    };
  }
}
