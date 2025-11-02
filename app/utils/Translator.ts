enum Status {
  AVAILABLE = "available",
  UNAVAILABLE = "unavailable",
  DOWNLOADABLE = "downloadable",
}

export class Translator {
  currentTranslator: window.Translator = null;
  currentTranslatorKey: string = "";

  async translate(text: string, from: string, to: string): Promise<string> {
    try {
      if (text.trim().length === 0) {
        return "";
      }

      const translatorAvailabilityStatus = await window.Translator.availability(
        {
          sourceLanguage: from,
          targetLanguage: to,
        }
      );

      console.log({ translatorAvailabilityStatus });

      if (translatorAvailabilityStatus === Status.UNAVAILABLE) {
        return `Translation from ${from} to ${to} not available`;
      }

      if (from === to) {
        return text;
      }

      const translatorKey = `${from}-${to}`;
      let translation = "";
      if (
        !this.currentTranslator ||
        this.currentTranslatorKey !== translatorKey
      ) {
        this.currentTranslator = await window.Translator.create({
          sourceLanguage: from,
          targetLanguage: to,
          monitor: (monitor: any) => {
            monitor.addEventListener("progress", (event: any) => {
              console.log(
                `Translation progress: ${event.loaded}/ ${event.total} loaded`
              );
            });
          },
        });

        this.currentTranslatorKey = translatorKey;
      }

      translation = await this.currentTranslator.translate(text);
      return translation;
    } catch (error) {
      console.error(`Translation error: ${error}`);
      return "Error";
    }
  }
}
