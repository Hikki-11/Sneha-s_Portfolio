import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  FutureExperienceEntry,
  PROFILE,
} from '../data/portfolioData';
import {
  deleteAllPdfsForCertFromDb,
  deleteCertificatePdfFromDb,
  loadAllCertificatePdfs,
  renderPdfFirstPagePreview,
  saveCertificatePdfToDb,
  StoredCertificatePdf,
} from '../utils/certificatePdfStore';

interface PortfolioCustomizationContextValue {
  portraitSrc: string | null;
  setPortraitSrc: (src: string | null) => void;
  certificateImages: Record<string, string>;
  setCertificateImage: (certId: string, src: string | null) => void;
  certificatePdfs: Record<string, StoredCertificatePdf[]>;
  uploadingCertId: string | null;
  uploadCertificatePdf: (
    certId: string,
    file: File,
    replaceExisting?: boolean
  ) => Promise<void>;
  removeCertificatePdf: (certId: string, pdfId: string) => Promise<void>;
  clearCertificatePdfs: (certId: string) => Promise<void>;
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

  const [certificatePdfs, setCertificatePdfs] = useState<
    Record<string, StoredCertificatePdf[]>
  >({});
  const [uploadingCertId, setUploadingCertId] = useState<string | null>(null);

  const [phoneNumber, setPhoneNumberState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.phone);
      if (!saved || saved.includes('[Add Phone Number]')) {
        return PROFILE.phonePlaceholder;
      }
      return saved;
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

  useEffect(() => {
    let active = true;
    loadAllCertificatePdfs().then((loaded) => {
      if (active) {
        setCertificatePdfs(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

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

  const uploadCertificatePdf = async (
    certId: string,
    file: File,
    replaceExisting = true
  ) => {
    setUploadingCertId(certId);
    try {
      const { previewDataUrl, pageCount } =
        await renderPdfFirstPagePreview(file);
      const record: StoredCertificatePdf = {
        id: `${certId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        certId,
        fileName: file.name,
        mimeType: file.type || 'application/pdf',
        size: file.size,
        pageCount,
        previewDataUrl,
        pdfBlob: file,
        uploadedAt: Date.now(),
      };

      if (replaceExisting) {
        await deleteAllPdfsForCertFromDb(certId);
      }
      await saveCertificatePdfToDb(record);

      setCertificatePdfs((prev) => ({
        ...prev,
        [certId]: replaceExisting
          ? [record]
          : [...(prev[certId] || []), record],
      }));
    } finally {
      setUploadingCertId(null);
    }
  };

  const removeCertificatePdf = async (certId: string, pdfId: string) => {
    await deleteCertificatePdfFromDb(pdfId);
    setCertificatePdfs((prev) => {
      const remaining = (prev[certId] || []).filter((item) => item.id !== pdfId);
      const next = { ...prev };
      if (remaining.length > 0) {
        next[certId] = remaining;
      } else {
        delete next[certId];
      }
      return next;
    });
  };

  const clearCertificatePdfs = async (certId: string) => {
    await deleteAllPdfsForCertFromDb(certId);
    setCertificatePdfs((prev) => {
      const next = { ...prev };
      delete next[certId];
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
        certificatePdfs,
        uploadingCertId,
        uploadCertificatePdf,
        removeCertificatePdf,
        clearCertificatePdfs,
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
