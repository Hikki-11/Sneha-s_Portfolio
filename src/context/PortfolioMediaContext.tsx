import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  FutureExperienceEntry,
  PROFILE,
} from '../data/portfolioData';

interface PortfolioCustomizationContextValue {
  portraitSrc: string | null;
  setPortraitSrc: (src: string | null) => void;
  certificateImages: Record<string, string>;
  setCertificateImage: (certId: string, src: string | null) => void;
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  futureExperience: FutureExperienceEntry[];
  addFutureExperience: (entry: Omit<FutureExperienceEntry, 'id'>) => void;
  removeFutureExperience: (id: string) => void;
}

const STORAGE_KEYS = {
  portrait: 'sneha_portfolio_portrait_preview',
  certificates: 'sneha_portfolio_cert_previews',
  phone: 'sneha_portfolio_phone_preview',
  futureExp: 'sneha_portfolio_future_exp',
};

const PortfolioCustomizationContext =
  createContext<PortfolioCustomizationContextValue | null>(null);

export function PortfolioCustomizationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [portraitSrc, setPortraitSrcState] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.portrait) || PROFILE.portraitUrl;
    } catch {
      return PROFILE.portraitUrl;
    }
  });

  const [certificateImages, setCertificateImages] = useState<
    Record<string, string>
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.certificates);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [phoneNumber, setPhoneNumberState] = useState<string>(() => {
    try {
      return (
        localStorage.getItem(STORAGE_KEYS.phone) || PROFILE.phonePlaceholder
      );
    } catch {
      return PROFILE.phonePlaceholder;
    }
  });

  const [futureExperience, setFutureExperience] = useState<
    FutureExperienceEntry[]
  >(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.futureExp);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const setPortraitSrc = (src: string | null) => {
    setPortraitSrcState(src);
    try {
      if (src) {
        localStorage.setItem(STORAGE_KEYS.portrait, src);
      } else {
        localStorage.removeItem(STORAGE_KEYS.portrait);
      }
    } catch {
      // Ignore storage quota errors for large local previews
    }
  };

  const setCertificateImage = (certId: string, src: string | null) => {
    setCertificateImages((prev) => {
      const next = { ...prev };
      if (src) {
        next[certId] = src;
      } else {
        delete next[certId];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.certificates, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const setPhoneNumber = (value: string) => {
    setPhoneNumberState(value);
    try {
      localStorage.setItem(STORAGE_KEYS.phone, value);
    } catch {
      // Ignore storage errors
    }
  };

  const addFutureExperience = (entry: Omit<FutureExperienceEntry, 'id'>) => {
    setFutureExperience((prev) => {
      const next = [
        { ...entry, id: `exp-${Date.now()}` },
        ...prev,
      ];
      try {
        localStorage.setItem(STORAGE_KEYS.futureExp, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const removeFutureExperience = (id: string) => {
    setFutureExperience((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.futureExp, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    // Sync default portrait if PROFILE.portraitUrl is later updated in code
    if (PROFILE.portraitUrl && !portraitSrc) {
      setPortraitSrcState(PROFILE.portraitUrl);
    }
  }, [portraitSrc]);

  return (
    <PortfolioCustomizationContext.Provider
      value={{
        portraitSrc,
        setPortraitSrc,
        certificateImages,
        setCertificateImage,
        phoneNumber,
        setPhoneNumber,
        futureExperience,
        addFutureExperience,
        removeFutureExperience,
      }}
    >
      {children}
    </PortfolioCustomizationContext.Provider>
  );
}

export function usePortfolioCustomization() {
  const ctx = useContext(PortfolioCustomizationContext);
  if (!ctx) {
    throw new Error(
      'usePortfolioCustomization must be used within PortfolioCustomizationProvider'
    );
  }
  return ctx;
}
