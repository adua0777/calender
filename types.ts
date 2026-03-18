import { SuKien } from "../types";

const STORAGE_KEY = "suKien";

export const taiSuKien = (): SuKien[] => {
  const duLieu = localStorage.getItem(STORAGE_KEY);
  return duLieu ? JSON.parse(duLieu) : [];
};

export const luuSuKien = (suKien: SuKien[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suKien));
};
