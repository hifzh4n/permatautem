"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { TRANSLATIONS } from "@/lib/data";

type Language = "ms" | "en";

interface I18nContextType {
    locale: Language;
    setLocale: (lang: Language) => void;
    t: typeof TRANSLATIONS.ms;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);
const LOCALE_STORAGE_KEY = "permata-locale";
const LOCALE_CHANGE_EVENT = "permata-locale-change";

function getLocaleSnapshot(): Language {
    if (typeof window === "undefined") {
        return "ms";
    }

    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === "en" ? "en" : "ms";
}

function subscribeLocale(onStoreChange: () => void): () => void {
    if (typeof window === "undefined") {
        return () => undefined;
    }

    const handleChange = () => onStoreChange();

    window.addEventListener("storage", handleChange);
    window.addEventListener(LOCALE_CHANGE_EVENT, handleChange);

    return () => {
        window.removeEventListener("storage", handleChange);
        window.removeEventListener(LOCALE_CHANGE_EVENT, handleChange);
    };
}

function deepMerge<T extends Record<string, unknown>>(base: T, override: Record<string, unknown>): T {
    const merged = { ...base } as Record<string, unknown>;

    for (const key of Object.keys(override)) {
        const baseValue = merged[key];
        const overrideValue = override[key];

        if (
            baseValue &&
            overrideValue &&
            typeof baseValue === "object" &&
            typeof overrideValue === "object" &&
            !Array.isArray(baseValue) &&
            !Array.isArray(overrideValue)
        ) {
            merged[key] = deepMerge(baseValue as Record<string, unknown>, overrideValue as Record<string, unknown>);
        } else {
            merged[key] = overrideValue;
        }
    }

    return merged as T;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const locale = useSyncExternalStore<Language>(subscribeLocale, getLocaleSnapshot, () => "ms");

    useEffect(() => {
        document.documentElement.lang = locale === "en" ? "en" : "ms";
    }, [locale]);

    const setLocale = (lang: Language) => {
        if (typeof window === "undefined") {
            return;
        }

        localStorage.setItem(LOCALE_STORAGE_KEY, lang);
        window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    };

    const t = locale === "en"
        ? deepMerge(TRANSLATIONS.ms, TRANSLATIONS.en as unknown as Record<string, unknown>)
        : TRANSLATIONS.ms;

    return (
        <I18nContext.Provider value={{ locale, setLocale, t }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within an I18nProvider");
    }
    return context;
}
