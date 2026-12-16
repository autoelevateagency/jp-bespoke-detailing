"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type { Dictionary, Locale } from "@/data/dictionary";

type DictionaryContextValue = {
  dictionary: Dictionary;
  locale: Locale;
};

const DictionaryContext = createContext<DictionaryContextValue | null>(null);

type DictionaryProviderProps = {
  dictionary: Dictionary;
  locale: Locale;
  children: ReactNode;
};

export const DictionaryProvider = ({
  dictionary,
  locale,
  children,
}: DictionaryProviderProps): React.ReactElement => {
  return (
    <DictionaryContext.Provider value={{ dictionary, locale }}>
      {children}
    </DictionaryContext.Provider>
  );
};

export const useDictionary = (): DictionaryContextValue => {
  const value = useContext(DictionaryContext);

  if (!value) {
    throw new Error("useDictionary must be used within DictionaryProvider");
  }

  return value;
};
