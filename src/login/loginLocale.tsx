import type { ReactNode } from "react";
import { createContext, useContext, useMemo, useState } from "react";

type LoginLocaleValue = {
    languageTag: string;
    setLanguageTag: (tag: string) => void;
    isRtl: boolean;
};

const LoginLocaleContext = createContext<LoginLocaleValue | undefined>(undefined);

function getStoredLanguageTag(): string | null {
    if (typeof window === "undefined") {
        return null;
    }

    try {
        return window.localStorage.getItem("login-language-tag");
    } catch {
        return null;
    }
}

function storeLanguageTag(tag: string) {
    if (typeof window === "undefined") {
        return;
    }

    try {
        window.localStorage.setItem("login-language-tag", tag);
    } catch {
        // Ignore storage errors (e.g. privacy mode)
    }
}

export function LoginLocaleProvider(props: { initialLanguageTag: string; children: ReactNode }) {
    const { initialLanguageTag, children } = props;

    const [languageTag, setLanguageTagState] = useState(() => {
        return getStoredLanguageTag() ?? initialLanguageTag;
    });

    const setLanguageTag = (tag: string) => {
        setLanguageTagState(tag);
        storeLanguageTag(tag);
    };

    const value = useMemo<LoginLocaleValue>(() => {
        return {
            languageTag,
            setLanguageTag,
            isRtl: languageTag.toLowerCase().startsWith("ar")
        };
    }, [languageTag]);

    return <LoginLocaleContext.Provider value={value}>{children}</LoginLocaleContext.Provider>;
}

export function useLoginLocale(fallbackLanguageTag: string): LoginLocaleValue {
    const context = useContext(LoginLocaleContext);

    if (context !== undefined) {
        return context;
    }

    return {
        languageTag: fallbackLanguageTag,
        setLanguageTag: () => {},
        isRtl: fallbackLanguageTag.toLowerCase().startsWith("ar")
    };
}
