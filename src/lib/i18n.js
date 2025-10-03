"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const SUPPORTED_LANGUAGES = ["TH", "EN", "ZH"];

const DICTIONARIES = {
  TH: {
    navbar: {
      home: "หน้าแรก",
      pricing: "อัตราค่าบริการและการชำระเงิน",
      works: "ผลงานของเรา",
      contact: "ติดต่อเรา",
      enquire: "สอบถาม",
      language: "ภาษา",
    },
  },
  EN: {
    navbar: {
      home: "Home",
      pricing: "Pricing & Payment",
      works: "Our Works",
      contact: "Contact Us",
      enquire: "Enquire",
      language: "Language",
    },
  },
  ZH: {
    navbar: {
      home: "首页",
      pricing: "价格与支付",
      works: "我们的作品",
      contact: "联系我们",
      enquire: "咨询",
      language: "语言",
    },
  },
};

const LanguageContext = createContext({
  language: "TH",
  setLanguage: () => {},
  t: (path) => path,
});

function getNested(dict, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), dict);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("TH");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("app_language");
      if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
        setLanguageState(saved);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("app_language", language);
    } catch {}
    if (typeof document !== "undefined") {
      document.documentElement.lang = language.toLowerCase();
      document.documentElement.setAttribute("data-lang", language);
    }
  }, [language]);

  const setLanguage = useCallback((code) => {
    if (SUPPORTED_LANGUAGES.includes(code)) {
      setLanguageState(code);
    }
  }, []);

  const t = useCallback(
    (path) => {
      const dict = DICTIONARIES[language] || DICTIONARIES.TH;
      return getNested(dict, path) ?? path;
    },
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const languagesList = [
  { code: "TH", name: "ไทย" },
  { code: "EN", name: "English" },
  { code: "ZH", name: "中文" },
];


