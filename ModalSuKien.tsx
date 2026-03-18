import React, { createContext, useState, useEffect, ReactNode } from "react";
import { SuKien } from "../types";
import { taiSuKien, luuSuKien } from "../services/luuTru";

interface SuKienContextType {
  suKien: SuKien[];
  themSuKien: (sk: SuKien) => void;
  capNhatSuKien: (id: string, capNhat: SuKien) => void;
  xoaSuKien: (id: string) => void;
  saoChepSuKien: (sk: SuKien) => void;
}

export const SuKienContext = createContext<SuKienContextType | undefined>(undefined);

export const SuKienProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [suKien, setSuKien] = useState<SuKien[]>([]);

  useEffect(() => {
    setSuKien(taiSuKien());
  }, []);

  useEffect(() => {
    luuSuKien(suKien);
  }, [suKien]);

  const themSuKien = (sk: SuKien) => {
    setSuKien([...suKien, sk]);
  };

  const capNhatSuKien = (id: string, capNhat: SuKien) => {
    setSuKien(suKien.map((s) => (s.id === id ? capNhat : s)));
  };

  const xoaSuKien = (id: string) => {
    setSuKien(suKien.filter((s) => s.id !== id));
  };

  const saoChepSuKien = (sk: SuKien) => {
    const moi = { ...sk, id: Date.now().toString() };
    setSuKien([...suKien, moi]);
  };

  return (
    <SuKienContext.Provider
      value={{
        suKien,
        themSuKien,
        capNhatSuKien,
        xoaSuKien,
        saoChepSuKien,
      }}
    >
      {children}
    </SuKienContext.Provider>
  );
};
