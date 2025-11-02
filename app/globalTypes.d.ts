export declare global {
  interface Window {
    LanguageDetector: {
      getAvailableLanguages(): Promise<string[]>;
      create: ({
        expectedInputLanguages,
      }: {
        expectedInputLanguages: string[];
      }) => Promise<Window.LanguageDetector>;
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
