export interface SuKien {
  id: string;
  title: string;
  start: string;
  end?: string;
  category: string;
  description?: string;
}

export type Category = 'hoc' | 'thi' | 'thethao' | 'giaitri';
