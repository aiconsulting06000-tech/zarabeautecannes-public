"use client";

import { useState } from "react";

interface PlanityGuideProps {
  isOpen: boolean;
}

type Language = "en" | "it" | "ar" | "ru" | "zh";

interface LanguageOption {
  code: Language;
  flag: string;
  label: string;
}

const languages: LanguageOption[] = [
  { code: "en", flag: "\u{1F1EC}\u{1F1E7}", label: "EN" },
  { code: "it", flag: "\u{1F1EE}\u{1F1F9}", label: "IT" },
  { code: "ar", flag: "\u{1F1F8}\u{1F1E6}", label: "AR" },
  { code: "ru", flag: "\u{1F1F7}\u{1F1FA}", label: "RU" },
  { code: "zh", flag: "\u{1F1E8}\u{1F1F3}", label: "ZH" },
];

interface TranslationEntry {
  fr: string;
  en: string;
  it: string;
  ar: string;
  ru: string;
  zh: string;
}

interface Section {
  title: Record<Language, string>;
  entries: TranslationEntry[];
}

const generalTerms: Section = {
  title: {
    en: "General Terms",
    it: "Termini Generali",
    ar: "\u0645\u0635\u0637\u0644\u062D\u0627\u062A \u0639\u0627\u0645\u0629",
    ru: "\u041E\u0431\u0449\u0438\u0435 \u0442\u0435\u0440\u043C\u0438\u043D\u044B",
    zh: "\u5E38\u7528\u672F\u8BED",
  },
  entries: [
    {
      fr: "Choisir",
      en: "Choose",
      it: "Scegliere",
      ar: "\u0627\u062E\u062A\u064A\u0627\u0631",
      ru: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C",
      zh: "\u9009\u62E9",
    },
    {
      fr: "Offres du jour",
      en: "Today's Offers",
      it: "Offerte del giorno",
      ar: "\u0639\u0631\u0648\u0636 \u0627\u0644\u064A\u0648\u0645",
      ru: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0434\u043D\u044F",
      zh: "\u4ECA\u65E5\u4F18\u60E0",
    },
    {
      fr: "RDV possible le dimanche",
      en: "Appointments available on Sundays",
      it: "Appuntamenti disponibili la domenica",
      ar: "\u0645\u0648\u0627\u0639\u064A\u062F \u0645\u062A\u0627\u062D\u0629 \u064A\u0648\u0645 \u0627\u0644\u0623\u062D\u062F",
      ru: "\u0417\u0430\u043F\u0438\u0441\u044C \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430 \u0432 \u0432\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435",
      zh: "\u5468\u65E5\u53EF\u9884\u7EA6",
    },
    {
      fr: "Sur devis",
      en: "Quote on request",
      it: "Su preventivo",
      ar: "\u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628",
      ru: "\u041F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0443",
      zh: "\u9700\u62A5\u4EF7",
    },
    {
      fr: "\u00E0 partir de",
      en: "Starting from",
      it: "A partire da",
      ar: "\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646",
      ru: "\u041E\u0442",
      zh: "\u8D77\u4EF7",
    },
    {
      fr: "Voir les X autres prestations",
      en: "See X other services",
      it: "Vedi altre X prestazioni",
      ar: "\u0639\u0631\u0636 X \u062E\u062F\u0645\u0627\u062A \u0623\u062E\u0631\u0649",
      ru: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0435\u0449\u0451 X \u0443\u0441\u043B\u0443\u0433",
      zh: "\u67E5\u770B\u5176\u4ED6 X \u9879\u670D\u52A1",
    },
  ],
};

const wellnessSection: Section = {
  title: {
    en: "Wellness & Spa",
    it: "Benessere & Spa",
    ar: "\u0627\u0644\u0639\u0627\u0641\u064A\u0629 \u0648\u0627\u0644\u0633\u0628\u0627",
    ru: "\u0412\u0435\u043B\u043D\u0435\u0441 \u0438 \u0421\u043F\u0430",
    zh: "\u517B\u751F\u4E0E\u6C34\u7597",
  },
  entries: [
    {
      fr: "Espace Bien-\u00CAtre / Hammam Privatif",
      en: "Wellness Area / Private Hammam",
      it: "Area Benessere / Hammam Privato",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629 / \u062D\u0645\u0627\u0645 \u062E\u0627\u0635",
      ru: "\u0417\u043E\u043D\u0430 \u043E\u0442\u0434\u044B\u0445\u0430 / \u041F\u0440\u0438\u0432\u0430\u0442\u043D\u044B\u0439 \u0445\u0430\u043C\u043C\u0430\u043C",
      zh: "\u517B\u751F\u533A / \u79C1\u4EBA\u571F\u8033\u5176\u6D74",
    },
    {
      fr: "Espace Bien-\u00CAtre / Jacuzzi Spa Privatif",
      en: "Wellness Area / Private Jacuzzi Spa",
      it: "Area Benessere / Jacuzzi Spa Privata",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629 / \u062C\u0627\u0643\u0648\u0632\u064A \u0633\u0628\u0627 \u062E\u0627\u0635",
      ru: "\u0417\u043E\u043D\u0430 \u043E\u0442\u0434\u044B\u0445\u0430 / \u041F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0435 \u0434\u0436\u0430\u043A\u0443\u0437\u0438 \u0441\u043F\u0430",
      zh: "\u517B\u751F\u533A / \u79C1\u4EBA\u6309\u6469\u6D74\u7F38",
    },
    {
      fr: "Espace Bien-\u00CAtre / Sauna D\u00E9toxifiant",
      en: "Wellness Area / Detox Sauna",
      it: "Area Benessere / Sauna Disintossicante",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629 / \u0633\u0627\u0648\u0646\u0627 \u0644\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0633\u0645\u0648\u0645",
      ru: "\u0417\u043E\u043D\u0430 \u043E\u0442\u0434\u044B\u0445\u0430 / \u0414\u0435\u0442\u043E\u043A\u0441-\u0441\u0430\u0443\u043D\u0430",
      zh: "\u517B\u751F\u533A / \u6392\u6BD2\u6851\u62FF",
    },
    {
      fr: "Espace Bien-\u00CAtre / Douche Sensorielle",
      en: "Wellness Area / Sensory Shower",
      it: "Area Benessere / Doccia Sensoriale",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629 / \u062F\u0634 \u062D\u0633\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043E\u0442\u0434\u044B\u0445\u0430 / \u0421\u0435\u043D\u0441\u043E\u0440\u043D\u044B\u0439 \u0434\u0443\u0448",
      zh: "\u517B\u751F\u533A / \u611F\u5B98\u6DCB\u6D74",
    },
    {
      fr: "Privatisation Espace Bien-\u00CAtre",
      en: "Private Wellness Area Rental",
      it: "Privatizzazione Area Benessere",
      ar: "\u062D\u062C\u0632 \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0627\u0641\u064A\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644",
      ru: "\u0410\u0440\u0435\u043D\u0434\u0430 \u0437\u043E\u043D\u044B \u043E\u0442\u0434\u044B\u0445\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C",
      zh: "\u79C1\u4EBA\u5305\u573A\u517B\u751F\u533A",
    },
  ],
};

const bodySection: Section = {
  title: {
    en: "Body Treatments",
    it: "Trattamenti Corpo",
    ar: "\u0639\u0644\u0627\u062C\u0627\u062A \u0627\u0644\u062C\u0633\u0645",
    ru: "\u041F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B \u0434\u043B\u044F \u0442\u0435\u043B\u0430",
    zh: "\u8EAB\u4F53\u62A4\u7406",
  },
  entries: [
    {
      fr: "Espace Gommage du Corps / Forfaits \u00C9vasion Enveloppement & Gommage Corps",
      en: "Body Scrub Area / Escape Packages: Body Wrap & Scrub",
      it: "Area Scrub Corpo / Pacchetti Evasione Impacco & Scrub Corpo",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u062A\u0642\u0634\u064A\u0631 \u0627\u0644\u062C\u0633\u0645 / \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0627\u0633\u062A\u0631\u062E\u0627\u0621: \u0644\u0641 \u0648\u062A\u0642\u0634\u064A\u0631 \u0627\u0644\u062C\u0633\u0645",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0438\u043B\u0438\u043D\u0433\u0430 / \u041F\u0430\u043A\u0435\u0442\u044B \u00AB\u041F\u043E\u0431\u0435\u0433\u00BB: \u043E\u0431\u0451\u0440\u0442\u044B\u0432\u0430\u043D\u0438\u0435 \u0438 \u0441\u043A\u0440\u0430\u0431 \u0434\u043B\u044F \u0442\u0435\u043B\u0430",
      zh: "\u8EAB\u4F53\u78E8\u7802\u533A / \u653E\u677E\u5957\u9910\uFF1A\u8EAB\u4F53\u88F9\u6577\u4E0E\u78E8\u7802",
    },
    {
      fr: "Espace Soin de Bronzage / Bronzage 100% Bio Naturel Sans UV",
      en: "Tanning Area / 100% Organic Natural UV-Free Tanning",
      it: "Area Abbronzatura / Abbronzatura 100% Bio Naturale Senza UV",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0633\u0645\u064A\u0631 / \u062A\u0633\u0645\u064A\u0631 \u0637\u0628\u064A\u0639\u064A 100% \u0639\u0636\u0648\u064A \u0628\u062F\u0648\u0646 \u0623\u0634\u0639\u0629 \u0641\u0648\u0642 \u0628\u0646\u0641\u0633\u062C\u064A\u0629",
      ru: "\u0417\u043E\u043D\u0430 \u0437\u0430\u0433\u0430\u0440\u0430 / 100% \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0440\u0433\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0437\u0430\u0433\u0430\u0440 \u0431\u0435\u0437 \u0423\u0424",
      zh: "\u7F8E\u9ED1\u533A / 100%\u6709\u673A\u5929\u7136\u65E0\u7D2B\u5916\u7EBF\u7F8E\u9ED1",
    },
  ],
};

const facialSection: Section = {
  title: {
    en: "Facial Treatments",
    it: "Trattamenti Viso",
    ar: "\u0639\u0644\u0627\u062C\u0627\u062A \u0627\u0644\u0648\u062C\u0647",
    ru: "\u041F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B \u0434\u043B\u044F \u043B\u0438\u0446\u0430",
    zh: "\u9762\u90E8\u62A4\u7406",
  },
  entries: [
    {
      fr: "Espace Soin Visage / Hydratation Soin Ultra R\u00E9g\u00E9n\u00E9rant Lifting Cor\u00E9en",
      en: "Facial Area / Ultra-Regenerating Hydration Korean Lifting Treatment",
      it: "Area Viso / Idratazione Trattamento Ultra Rigenerante Lifting Coreano",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0648\u062C\u0647 / \u062A\u0631\u0637\u064A\u0628 \u0641\u0627\u0626\u0642 \u0627\u0644\u062A\u062C\u062F\u064A\u062F \u0644\u0634\u062F \u0627\u0644\u0648\u062C\u0647 \u0627\u0644\u0643\u0648\u0631\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u0443\u0445\u043E\u0434\u0430 \u0437\u0430 \u043B\u0438\u0446\u043E\u043C / \u0423\u043B\u044C\u0442\u0440\u0430\u0440\u0435\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u044E\u0449\u0435\u0435 \u0443\u0432\u043B\u0430\u0436\u043D\u0435\u043D\u0438\u0435 \u043A\u043E\u0440\u0435\u0439\u0441\u043A\u0438\u0439 \u043B\u0438\u0444\u0442\u0438\u043D\u0433",
      zh: "\u9762\u90E8\u62A4\u7406\u533A / \u8D85\u7EA7\u518D\u751F\u4FDD\u6E7F\u97E9\u5F0F\u63D0\u62C9\u62A4\u7406",
    },
    {
      fr: "Espace Soins Visage / La Sultane de Saba, Valcena, Gemology",
      en: "Facial Area / La Sultane de Saba, Valcena, Gemology",
      it: "Area Viso / La Sultane de Saba, Valcena, Gemology",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0648\u062C\u0647 / La Sultane de Saba\u060C Valcena\u060C Gemology",
      ru: "\u0417\u043E\u043D\u0430 \u0443\u0445\u043E\u0434\u0430 \u0437\u0430 \u043B\u0438\u0446\u043E\u043C / La Sultane de Saba, Valcena, Gemology",
      zh: "\u9762\u90E8\u62A4\u7406\u533A / La Sultane de Saba\u3001Valcena\u3001Gemology",
    },
  ],
};

const massageSection: Section = {
  title: {
    en: "Massage",
    it: "Massaggi",
    ar: "\u0627\u0644\u0645\u0633\u0627\u062C",
    ru: "\u041C\u0430\u0441\u0441\u0430\u0436",
    zh: "\u6309\u6469",
  },
  entries: [
    {
      fr: "Espace Massages / Drainage Lymphatique",
      en: "Massage Area / Lymphatic Drainage",
      it: "Area Massaggi / Drenaggio Linfatico",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u062A\u0635\u0631\u064A\u0641 \u0644\u0645\u0641\u0627\u0648\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u041B\u0438\u043C\u0444\u043E\u0434\u0440\u0435\u043D\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u6DCB\u5DF4\u5F15\u6D41",
    },
    {
      fr: "Espace Massages / Mad\u00E9roth\u00E9rapie Anti-Cellulite",
      en: "Massage Area / Anti-Cellulite Wood Therapy",
      it: "Area Massaggi / Maderoterapia Anti-Cellulite",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0627\u0644\u0639\u0644\u0627\u062C \u0628\u0627\u0644\u062E\u0634\u0628 \u0644\u0645\u0643\u0627\u0641\u062D\u0629 \u0627\u0644\u0633\u064A\u0644\u0648\u0644\u064A\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u041C\u0430\u0434\u0435\u0440\u043E\u0442\u0435\u0440\u0430\u043F\u0438\u044F \u043F\u0440\u043E\u0442\u0438\u0432 \u0446\u0435\u043B\u043B\u044E\u043B\u0438\u0442\u0430",
      zh: "\u6309\u6469\u533A / \u6728\u7597\u6297\u8702\u7A9D\u7EC4\u7EC7",
    },
    {
      fr: "Espace Massages / Massage Ayurv\u00E9dique",
      en: "Massage Area / Ayurvedic Massage",
      it: "Area Massaggi / Massaggio Ayurvedico",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u0623\u064A\u0648\u0631\u0641\u064A\u062F\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u0410\u044E\u0440\u0432\u0435\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0430\u0441\u0441\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u963F\u80B2\u5410\u6309\u6469",
    },
    {
      fr: "Espace Massages / Massage Relaxant",
      en: "Massage Area / Relaxation Massage",
      it: "Area Massaggi / Massaggio Rilassante",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u0627\u0633\u062A\u0631\u062E\u0627\u0621",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u0420\u0435\u043B\u0430\u043A\u0441-\u043C\u0430\u0441\u0441\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u653E\u677E\u6309\u6469",
    },
    {
      fr: "Espace Massages / Massage Bien-\u00CAtre",
      en: "Massage Area / Wellness Massage",
      it: "Area Massaggi / Massaggio Benessere",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u0627\u0644\u0639\u0627\u0641\u064A\u0629",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u041E\u0437\u0434\u043E\u0440\u043E\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u517B\u751F\u6309\u6469",
    },
    {
      fr: "Espace Massages / Massage Sportif",
      en: "Massage Area / Sports Massage",
      it: "Area Massaggi / Massaggio Sportivo",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u0631\u064A\u0627\u0636\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0441\u0441\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u8FD0\u52A8\u6309\u6469",
    },
    {
      fr: "Espace Massages / Massage du Dos",
      en: "Massage Area / Back Massage",
      it: "Area Massaggi / Massaggio alla Schiena",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u0627\u0644\u0638\u0647\u0631",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u041C\u0430\u0441\u0441\u0430\u0436 \u0441\u043F\u0438\u043D\u044B",
      zh: "\u6309\u6469\u533A / \u80CC\u90E8\u6309\u6469",
    },
    {
      fr: "Espace Massages / Massage Tha\u00EFlandais",
      en: "Massage Area / Thai Massage",
      it: "Area Massaggi / Massaggio Thailandese",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0645\u0633\u0627\u062C \u062A\u0627\u064A\u0644\u0627\u0646\u062F\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u0422\u0430\u0439\u0441\u043A\u0438\u0439 \u043C\u0430\u0441\u0441\u0430\u0436",
      zh: "\u6309\u6469\u533A / \u6CF0\u5F0F\u6309\u6469",
    },
    {
      fr: "Espace Massages / R\u00E9flexologie Plantaire",
      en: "Massage Area / Foot Reflexology",
      it: "Area Massaggi / Riflessologia Plantare",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0633\u0627\u062C / \u0631\u064A\u0641\u0644\u0643\u0633\u0648\u0644\u0648\u062C\u064A \u0627\u0644\u0642\u062F\u0645",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u0441\u0441\u0430\u0436\u0430 / \u0420\u0435\u0444\u043B\u0435\u043A\u0441\u043E\u043B\u043E\u0433\u0438\u044F \u0441\u0442\u043E\u043F",
      zh: "\u6309\u6469\u533A / \u8DB3\u5E95\u53CD\u5C04\u7597\u6CD5",
    },
  ],
};

const beautySection: Section = {
  title: {
    en: "Beauty & Aesthetics",
    it: "Bellezza & Estetica",
    ar: "\u0627\u0644\u062C\u0645\u0627\u0644 \u0648\u0627\u0644\u062A\u062C\u0645\u064A\u0644",
    ru: "\u041A\u0440\u0430\u0441\u043E\u0442\u0430 \u0438 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0430",
    zh: "\u7F8E\u5BB9\u4E0E\u7F8E\u5B66",
  },
  entries: [
    {
      fr: "Espace Extensions Cils",
      en: "Eyelash Extensions Area",
      it: "Area Extension Ciglia",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0648\u0635\u0644\u0627\u062A \u0627\u0644\u0631\u0645\u0648\u0634",
      ru: "\u0417\u043E\u043D\u0430 \u043D\u0430\u0440\u0430\u0449\u0438\u0432\u0430\u043D\u0438\u044F \u0440\u0435\u0441\u043D\u0438\u0446",
      zh: "\u7F8E\u776B\u5AC1\u63A5\u533A",
    },
    {
      fr: "Espace Esth\u00E9tique / Beaut\u00E9 du Regard",
      en: "Aesthetics Area / Eye Beauty",
      it: "Area Estetica / Bellezza dello Sguardo",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u062C\u0645\u064A\u0644 / \u062C\u0645\u0627\u0644 \u0627\u0644\u0639\u064A\u0646\u064A\u0646",
      ru: "\u0417\u043E\u043D\u0430 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0438 / \u041A\u0440\u0430\u0441\u043E\u0442\u0430 \u0432\u0437\u0433\u043B\u044F\u0434\u0430",
      zh: "\u7F8E\u5BB9\u533A / \u7740\u773C\u7F8E\u5BB9",
    },
    {
      fr: "Espace Esth\u00E9tique / \u00C9pilation Femme",
      en: "Aesthetics Area / Women's Hair Removal",
      it: "Area Estetica / Epilazione Donna",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u062C\u0645\u064A\u0644 / \u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0634\u0639\u0631 \u0644\u0644\u0633\u064A\u062F\u0627\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0438 / \u0416\u0435\u043D\u0441\u043A\u0430\u044F \u044D\u043F\u0438\u043B\u044F\u0446\u0438\u044F",
      zh: "\u7F8E\u5BB9\u533A / \u5973\u58EB\u8131\u6BDB",
    },
    {
      fr: "Espace Esth\u00E9tique / Forfaits \u00C9pilation Femme",
      en: "Aesthetics Area / Women's Hair Removal Packages",
      it: "Area Estetica / Pacchetti Epilazione Donna",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u062C\u0645\u064A\u0644 / \u0628\u0627\u0642\u0627\u062A \u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0634\u0639\u0631 \u0644\u0644\u0633\u064A\u062F\u0627\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0438 / \u041F\u0430\u043A\u0435\u0442\u044B \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u044D\u043F\u0438\u043B\u044F\u0446\u0438\u0438",
      zh: "\u7F8E\u5BB9\u533A / \u5973\u58EB\u8131\u6BDB\u5957\u9910",
    },
    {
      fr: "Espace Esth\u00E9tique / \u00C9pilation Homme",
      en: "Aesthetics Area / Men's Hair Removal",
      it: "Area Estetica / Epilazione Uomo",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u062C\u0645\u064A\u0644 / \u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0634\u0639\u0631 \u0644\u0644\u0631\u062C\u0627\u0644",
      ru: "\u0417\u043E\u043D\u0430 \u044D\u0441\u0442\u0435\u0442\u0438\u043A\u0438 / \u041C\u0443\u0436\u0441\u043A\u0430\u044F \u044D\u043F\u0438\u043B\u044F\u0446\u0438\u044F",
      zh: "\u7F8E\u5BB9\u533A / \u7537\u58EB\u8131\u6BDB",
    },
  ],
};

const nailsSection: Section = {
  title: {
    en: "Nails",
    it: "Unghie",
    ar: "\u0627\u0644\u0623\u0638\u0627\u0641\u0631",
    ru: "\u041D\u043E\u0433\u0442\u0438",
    zh: "\u7F8E\u7532",
  },
  entries: [
    {
      fr: "Espace Beaut\u00E9 des Ongles & Pose Gel",
      en: "Nail Beauty & Gel Application Area",
      it: "Area Bellezza Unghie & Applicazione Gel",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u062C\u0645\u0627\u0644 \u0627\u0644\u0623\u0638\u0627\u0641\u0631 \u0648\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u062C\u0644",
      ru: "\u0417\u043E\u043D\u0430 \u043A\u0440\u0430\u0441\u043E\u0442\u044B \u043D\u043E\u0433\u0442\u0435\u0439 \u0438 \u0433\u0435\u043B\u044C-\u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435",
      zh: "\u7F8E\u7532\u4E0E\u7F8E\u7532\u51DD\u80F6\u533A",
    },
    {
      fr: "Espace Manucure Beaut\u00E9 des Mains",
      en: "Manicure & Hand Beauty Area",
      it: "Area Manicure Bellezza delle Mani",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0627\u0646\u064A\u0643\u064A\u0631 \u0648\u062C\u0645\u0627\u0644 \u0627\u0644\u064A\u062F\u064A\u0646",
      ru: "\u0417\u043E\u043D\u0430 \u043C\u0430\u043D\u0438\u043A\u044E\u0440\u0430 \u0438 \u043A\u0440\u0430\u0441\u043E\u0442\u044B \u0440\u0443\u043A",
      zh: "\u7F8E\u7532\u4E0E\u624B\u90E8\u7F8E\u5BB9\u533A",
    },
    {
      fr: "Espace & Beaut\u00E9 Pieds",
      en: "Foot Beauty Area",
      it: "Area Bellezza Piedi",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u062C\u0645\u0627\u0644 \u0627\u0644\u0642\u062F\u0645\u064A\u0646",
      ru: "\u0417\u043E\u043D\u0430 \u043A\u0440\u0430\u0441\u043E\u0442\u044B \u0441\u0442\u043E\u043F",
      zh: "\u8DB3\u90E8\u7F8E\u5BB9\u533A",
    },
  ],
};

const semiPermanentSection: Section = {
  title: {
    en: "Semi-Permanent Makeup",
    it: "Trucco Semipermanente",
    ar: "\u0627\u0644\u0645\u0643\u064A\u0627\u062C \u0634\u0628\u0647 \u0627\u0644\u062F\u0627\u0626\u0645",
    ru: "\u041F\u0435\u0440\u043C\u0430\u043D\u0435\u043D\u0442\u043D\u044B\u0439 \u043C\u0430\u043A\u0438\u044F\u0436",
    zh: "\u534A\u6C38\u4E45\u5316\u5986",
  },
  entries: [
    {
      fr: "Espace Maquillage Semi-Permanent",
      en: "Semi-Permanent Makeup Area",
      it: "Area Trucco Semipermanente",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0643\u064A\u0627\u062C \u0634\u0628\u0647 \u0627\u0644\u062F\u0627\u0626\u0645",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0435\u0440\u043C\u0430\u043D\u0435\u043D\u0442\u043D\u043E\u0433\u043E \u043C\u0430\u043A\u0438\u044F\u0436\u0430",
      zh: "\u534A\u6C38\u4E45\u5316\u5986\u533A",
    },
  ],
};

const hairSpaSection: Section = {
  title: {
    en: "Hair Spa",
    it: "Hair Spa",
    ar: "\u0633\u0628\u0627 \u0627\u0644\u0634\u0639\u0631",
    ru: "\u0421\u043F\u0430 \u0434\u043B\u044F \u0432\u043E\u043B\u043E\u0441",
    zh: "\u5934\u53D1\u6C34\u7597",
  },
  entries: [
    {
      fr: "Espace Hair Spa de Luxe / Soin Capillaire",
      en: "Luxury Hair Spa Area / Hair Treatment",
      it: "Area Hair Spa di Lusso / Trattamento Capillare",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0633\u0628\u0627 \u0627\u0644\u0634\u0639\u0631 \u0627\u0644\u0641\u0627\u062E\u0631\u0629 / \u0639\u0644\u0627\u062C \u0627\u0644\u0634\u0639\u0631",
      ru: "\u0417\u043E\u043D\u0430 \u043B\u044E\u043A\u0441\u043E\u0432\u043E\u0433\u043E \u0441\u043F\u0430 \u0434\u043B\u044F \u0432\u043E\u043B\u043E\u0441 / \u0423\u0445\u043E\u0434 \u0437\u0430 \u0432\u043E\u043B\u043E\u0441\u0430\u043C\u0438",
      zh: "\u8C6A\u534E\u5934\u53D1\u6C34\u7597\u533A / \u5934\u53D1\u62A4\u7406",
    },
  ],
};

const hairSection: Section = {
  title: {
    en: "Hair / Hairdressing",
    it: "Capelli / Parrucchiere",
    ar: "\u0627\u0644\u0634\u0639\u0631 / \u062A\u0635\u0641\u064A\u0641 \u0627\u0644\u0634\u0639\u0631",
    ru: "\u0412\u043E\u043B\u043E\u0441\u044B / \u041F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u0430\u044F",
    zh: "\u7F8E\u53D1 / \u7406\u53D1",
  },
  entries: [
    {
      fr: "Espace Coiffure / Brushing - Coupe - Femme",
      en: "Hair Area / Blow-Dry - Cut - Women",
      it: "Area Parrucchiere / Piega - Taglio - Donna",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u062A\u062C\u0641\u064A\u0641 - \u0642\u0635 - \u0633\u064A\u062F\u0627\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0423\u043A\u043B\u0430\u0434\u043A\u0430 - \u0421\u0442\u0440\u0438\u0436\u043A\u0430 - \u0416\u0435\u043D\u0441\u043A\u0430\u044F",
      zh: "\u7F8E\u53D1\u533A / \u5439\u98CE\u9020\u578B - \u526A\u53D1 - \u5973\u58EB",
    },
    {
      fr: "Espace Coiffure / Coloration - Femme",
      en: "Hair Area / Colouring - Women",
      it: "Area Parrucchiere / Colorazione - Donna",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0635\u0628\u063A\u0629 - \u0633\u064A\u062F\u0627\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u041E\u043A\u0440\u0430\u0448\u0438\u0432\u0430\u043D\u0438\u0435 - \u0416\u0435\u043D\u0441\u043A\u043E\u0435",
      zh: "\u7F8E\u53D1\u533A / \u67D3\u53D1 - \u5973\u58EB",
    },
    {
      fr: "Espace Coiffure / Balayages, Ombr\u00E9 Hair, Baby Light - Femme",
      en: "Hair Area / Balayage, Ombr\u00E9, Baby Lights - Women",
      it: "Area Parrucchiere / Balayage, Ombr\u00E9 Hair, Baby Light - Donna",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0628\u0627\u0644\u0627\u064A\u0627\u062C\u060C \u0623\u0648\u0645\u0628\u0631\u064A\u0647\u060C \u0628\u064A\u0628\u064A \u0644\u0627\u064A\u062A - \u0633\u064A\u062F\u0627\u062A",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0411\u0430\u043B\u0430\u044F\u0436, \u043E\u043C\u0431\u0440\u0435, \u0431\u044D\u0431\u0438\u043B\u0430\u0439\u0442\u0441 - \u0416\u0435\u043D\u0441\u043A\u043E\u0435",
      zh: "\u7F8E\u53D1\u533A / \u6324\u67D3\u3001\u6E10\u53D8\u8272\u3001\u5A74\u513F\u5149 - \u5973\u58EB",
    },
    {
      fr: "Espace Coiffure / Patines",
      en: "Hair Area / Toners",
      it: "Area Parrucchiere / Patinature",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u062A\u0648\u0646\u0631 \u0627\u0644\u0634\u0639\u0631",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0422\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
      zh: "\u7F8E\u53D1\u533A / \u8C03\u8272\u62A4\u7406",
    },
    {
      fr: "Espace Coiffure / Soins Curly",
      en: "Hair Area / Curly Hair Treatments",
      it: "Area Parrucchiere / Trattamenti Ricci",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0639\u0644\u0627\u062C\u0627\u062A \u0627\u0644\u0634\u0639\u0631 \u0627\u0644\u0645\u062C\u0639\u062F",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0423\u0445\u043E\u0434 \u0437\u0430 \u043A\u0443\u0434\u0440\u044F\u0432\u044B\u043C\u0438 \u0432\u043E\u043B\u043E\u0441\u0430\u043C\u0438",
      zh: "\u7F8E\u53D1\u533A / \u5377\u53D1\u62A4\u7406",
    },
    {
      fr: "Espace Coiffure / Lissage K\u00E9ratine",
      en: "Hair Area / Keratin Straightening",
      it: "Area Parrucchiere / Lisciatura alla Cheratina",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0641\u0631\u062F \u0627\u0644\u0634\u0639\u0631 \u0628\u0627\u0644\u0643\u064A\u0631\u0627\u062A\u064A\u0646",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u041A\u0435\u0440\u0430\u0442\u0438\u043D\u043E\u0432\u043E\u0435 \u0432\u044B\u043F\u0440\u044F\u043C\u043B\u0435\u043D\u0438\u0435",
      zh: "\u7F8E\u53D1\u533A / \u89D2\u86CB\u767D\u62C9\u76F4",
    },
    {
      fr: "Espace Coiffure / Lissage K\u00E9ratine Sp\u00E9ciale Cheveux Blond",
      en: "Hair Area / Keratin Straightening for Blonde Hair",
      it: "Area Parrucchiere / Lisciatura Cheratina Speciale Capelli Biondi",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0641\u0631\u062F \u0627\u0644\u0643\u064A\u0631\u0627\u062A\u064A\u0646 \u0627\u0644\u062E\u0627\u0635 \u0628\u0627\u0644\u0634\u0639\u0631 \u0627\u0644\u0623\u0634\u0642\u0631",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u041A\u0435\u0440\u0430\u0442\u0438\u043D\u043E\u0432\u043E\u0435 \u0432\u044B\u043F\u0440\u044F\u043C\u043B\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u0441\u0432\u0435\u0442\u043B\u044B\u0445 \u0432\u043E\u043B\u043E\u0441",
      zh: "\u7F8E\u53D1\u533A / \u91D1\u53D1\u4E13\u7528\u89D2\u86CB\u767D\u62C9\u76F4",
    },
    {
      fr: "Espace Coiffure / Soin Botox Profond Vegan",
      en: "Hair Area / Deep Vegan Botox Treatment",
      it: "Area Parrucchiere / Trattamento Botox Profondo Vegano",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0639\u0644\u0627\u062C \u0628\u0648\u062A\u0648\u0643\u0633 \u0639\u0645\u064A\u0642 \u0646\u0628\u0627\u062A\u064A",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0432\u0435\u0433\u0430\u043D\u0441\u043A\u0438\u0439 \u0431\u043E\u0442\u043E\u043A\u0441-\u0443\u0445\u043E\u0434",
      zh: "\u7F8E\u53D1\u533A / \u7D20\u98DF\u6DF1\u5C42\u808E\u6BD2\u62A4\u7406",
    },
    {
      fr: "Espace Coiffure / Soin Botox Profond Rejuvenator",
      en: "Hair Area / Deep Botox Rejuvenating Treatment",
      it: "Area Parrucchiere / Trattamento Botox Profondo Ringiovanente",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0639\u0644\u0627\u062C \u0628\u0648\u062A\u0648\u0643\u0633 \u0639\u0645\u064A\u0642 \u0644\u062A\u062C\u062F\u064A\u062F \u0627\u0644\u0634\u0628\u0627\u0628",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u043E\u043C\u043E\u043B\u0430\u0436\u0438\u0432\u0430\u044E\u0449\u0438\u0439 \u0431\u043E\u0442\u043E\u043A\u0441-\u0443\u0445\u043E\u0434",
      zh: "\u7F8E\u53D1\u533A / \u6DF1\u5C42\u808E\u6BD2\u7D20\u62B9\u5E73\u62A4\u7406",
    },
    {
      fr: "Espace Coiffure / Permanente",
      en: "Hair Area / Perm",
      it: "Area Parrucchiere / Permanente",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u062A\u0645\u0648\u064A\u062C \u062F\u0627\u0626\u0645",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0425\u0438\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0437\u0430\u0432\u0438\u0432\u043A\u0430",
      zh: "\u7F8E\u53D1\u533A / \u70EB\u53D1",
    },
    {
      fr: "Espace Coiffure / Extensions de Cheveux",
      en: "Hair Area / Hair Extensions",
      it: "Area Parrucchiere / Extension di Capelli",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0648\u0635\u0644\u0627\u062A \u0627\u0644\u0634\u0639\u0631",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u041D\u0430\u0440\u0430\u0449\u0438\u0432\u0430\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u0441",
      zh: "\u7F8E\u53D1\u533A / \u63A5\u53D1",
    },
    {
      fr: "Espace Coiffure / Forfaits Homme",
      en: "Hair Area / Men's Packages",
      it: "Area Parrucchiere / Pacchetti Uomo",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0631\u062C\u0627\u0644",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u041C\u0443\u0436\u0441\u043A\u0438\u0435 \u043F\u0430\u043A\u0435\u0442\u044B",
      zh: "\u7F8E\u53D1\u533A / \u7537\u58EB\u5957\u9910",
    },
    {
      fr: "Espace Coiffure / Coupe Enfant",
      en: "Hair Area / Children's Haircut",
      it: "Area Parrucchiere / Taglio Bambino",
      ar: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0635\u0641\u064A\u0641 / \u0642\u0635 \u0634\u0639\u0631 \u0627\u0644\u0623\u0637\u0641\u0627\u0644",
      ru: "\u0417\u043E\u043D\u0430 \u043F\u0430\u0440\u0438\u043A\u043C\u0430\u0445\u0435\u0440\u0441\u043A\u043E\u0439 / \u0414\u0435\u0442\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0438\u0436\u043A\u0430",
      zh: "\u7F8E\u53D1\u533A / \u513F\u7AE5\u7406\u53D1",
    },
  ],
};

const allSections: Section[] = [
  generalTerms,
  wellnessSection,
  bodySection,
  facialSection,
  massageSection,
  beautySection,
  nailsSection,
  semiPermanentSection,
  hairSpaSection,
  hairSection,
];

export default function PlanityGuide({ isOpen }: PlanityGuideProps) {
  const [activeLang, setActiveLang] = useState<Language>("en");

  if (!isOpen) return null;

  return (
    <div className="w-full rounded-2xl border border-border bg-secondary p-6 mb-8">
      <h3 className="text-xl font-bold text-primary mb-2">
        {activeLang === "en" && "Service Translation Guide"}
        {activeLang === "it" && "Guida alla Traduzione dei Servizi"}
        {activeLang === "ar" && "\u062F\u0644\u064A\u0644 \u062A\u0631\u062C\u0645\u0629 \u0627\u0644\u062E\u062F\u0645\u0627\u062A"}
        {activeLang === "ru" && "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432 \u0443\u0441\u043B\u0443\u0433"}
        {activeLang === "zh" && "\u670D\u52A1\u7FFB\u8BD1\u6307\u5357"}
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        {activeLang === "en" &&
          "The Planity booking widget is in French. Use this guide to understand each service category."}
        {activeLang === "it" &&
          "Il widget di prenotazione Planity \u00E8 in francese. Usa questa guida per capire ogni categoria di servizio."}
        {activeLang === "ar" &&
          "\u0623\u062F\u0627\u0629 \u0627\u0644\u062D\u062C\u0632 Planity \u0628\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629. \u0627\u0633\u062A\u062E\u062F\u0645 \u0647\u0630\u0627 \u0627\u0644\u062F\u0644\u064A\u0644 \u0644\u0641\u0647\u0645 \u0643\u0644 \u0641\u0626\u0629 \u062E\u062F\u0645\u0629."}
        {activeLang === "ru" &&
          "\u0412\u0438\u0434\u0436\u0435\u0442 \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F Planity \u043D\u0430 \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u043E\u043C. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u044D\u0442\u043E\u0442 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0434\u043B\u044F \u043F\u043E\u043D\u0438\u043C\u0430\u043D\u0438\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0439 \u0443\u0441\u043B\u0443\u0433."}
        {activeLang === "zh" &&
          "Planity\u9884\u7EA6\u5C0F\u7EC4\u4EF6\u4E3A\u6CD5\u8BED\u754C\u9762\u3002\u8BF7\u4F7F\u7528\u6B64\u6307\u5357\u4E86\u89E3\u6BCF\u4E2A\u670D\u52A1\u7C7B\u522B\u3002"}
      </p>

      {/* Language Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setActiveLang(lang.code)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeLang === lang.code
                ? "bg-primary text-secondary"
                : "bg-secondary border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            }`}
          >
            {lang.flag} {lang.label}
          </button>
        ))}
      </div>

      {/* Translation Sections */}
      <div className="space-y-6">
        {allSections.map((section, sIdx) => (
          <div key={sIdx}>
            <h4 className="text-primary font-semibold text-sm uppercase tracking-wider mb-3 border-b border-border pb-2">
              {section.title[activeLang]}
            </h4>
            <div className="space-y-2">
              {section.entries.map((entry, eIdx) => (
                <div
                  key={eIdx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 py-1.5 border-b border-border/30 last:border-0"
                >
                  <span className="text-foreground font-bold text-sm">
                    {entry.fr}
                  </span>
                  <span
                    className="text-muted-foreground text-sm"
                    dir={activeLang === "ar" ? "rtl" : "ltr"}
                  >
                    {entry[activeLang]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
