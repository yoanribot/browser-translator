"use client";

import { useEffect, useState } from "react";
import { useTranslator } from "./utils/useTranslator";
import { useDebounce } from "./utils/useDebounce";

const supportedLanguages = [
  { code: "auto", name: "Detect Language" },
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
] as const;

export default function Home() {
  const [origin, setOrigin] = useState("auto");
  const [target, setTarget] = useState("fr");
  const [textSource, setTextSource] = useState("");
  const [textTarget, setTextTarget] = useState("");

  const { translate, checkAPISupport, detectLanguage } = useTranslator();

  const handleSwap = () => {
    setOrigin(target);
    setTarget(origin);
    setTextSource(textTarget);
    setTextTarget(textSource);
  };

  const translateDebounced = useDebounce(async () => {
    const translatedText = await translate(textSource, origin, target);
    setTextTarget(translatedText);
  }, 1000);

  useEffect(() => {
    if (!checkAPISupport()) {
      console.warn("❌ Translation APIs are not supported in this browser.");
    } else {
      console.log("✅ Translation APIs are supported.");
    }
  }, [checkAPISupport]);

  useEffect(() => {
    if (textSource.trim().length > 0) {
      if (origin === "auto") {
        detectLanguage(textSource).then(async (detectedLang) => {
          if (supportedLanguages.some((lang) => lang.code === detectedLang)) {
            const translatedText = await translate(
              textSource,
              detectedLang,
              target
            );
            setTextTarget(translatedText);
          }
        });
      } else {
        translateDebounced();
      }
    } else {
      setTextTarget("");
    }
  }, [
    textSource,
    origin,
    target,
    detectLanguage,
    translate,
    translateDebounced,
  ]);

  return (
    <main>
      <section className="p-4 max-w-5xl mx-auto">
        <div className="flex justify-between gap-2">
          <select
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="rounded-lg border border-gray-300 flex-1 p-2  focus:border-sky-500 focus:outline focus:outline-sky-500"
          >
            {supportedLanguages.map((lang) => (
              <option key={lang.code} value={lang.code} className="text-black">
                {lang.name}
              </option>
            ))}
          </select>

          <button onClick={handleSwap} className="material-symbols-outlined">
            swap_horiz
          </button>

          <select
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="rounded-lg border border-gray-300 flex-1  p-2  focus:border-sky-500 focus:outline focus:outline-sky-500"
          >
            {supportedLanguages.map((lang) => (
              <option key={lang.code} value={lang.code} className="text-black">
                {lang.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 flex gap-8 justify-between h-100">
          <div className="flex flex-col gap-4 flex-1">
            <textarea
              placeholder="Introduce un texto"
              maxLength={5000}
              value={textSource}
              onChange={(e) => setTextSource(e.target.value)}
              className="h-full border border-gray-300 p-4 focus:border-sky-500 focus:outline focus:outline-sky-500 rounded-lg
"
            ></textarea>
            <div>
              <button
                className="button material-symbols-outlined hover:pointer-cursor"
                onClick={() => setTextSource("")}
              >
                delete
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 flex-1">
            <output className="output h-full border border-gray-300 p-4 focus:border-sky-500 focus:outline focus:outline-sky-500 rounded-lg overflow-y-scroll">
              {textTarget}
            </output>

            <div>
              <button
                className="button material-symbols-outlined hover:pointer-cursor"
                onClick={() => navigator.clipboard.writeText(textTarget)}
              >
                copy_all
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
