import type { ReactNode } from 'react';

export interface Recommendation {
  name: string;
  description: string;
  address: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface Category {
  id: string;
  name: string;
  // Fix: Use ReactNode type which is now imported.
  icon: ReactNode;
}
