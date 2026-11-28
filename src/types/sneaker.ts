export type BrandId =
  | 'nike'
  | 'adidas'
  | 'jordan'
  | 'puma'
  | 'new-balance'
  | 'asics'
  | 'converse'
  | 'reebok';

export type SneakerCategory =
  | 'All'
  | 'Basketball'
  | 'Running'
  | 'Lifestyle'
  | 'Heritage'
  | 'Court';

export type CollectionTag =
  | 'Featured'
  | 'Trending'
  | 'New Arrivals'
  | 'Limited Edition';

export interface SneakerColorway {
  name: string;
  hex: string;
  secondaryHex: string;
  plateImage?: string;
}

export interface SneakerSpec {
  label: string;
  value: string;
}

export interface Sneaker {
  id: string;
  modelCode: string;
  brand: BrandId;
  brandName: string;
  model: string;
  subtitle: string;
  category: Exclude<SneakerCategory, 'All'>;
  collections: CollectionTag[];
  releaseYear: string;
  primaryColorName: string;
  image: string;
  galleryImages: string[];
  description: string;
  materials: string[];
  specs: SneakerSpec[];
  sizes: number[];
  colors: SneakerColorway[];
  rackFloor: 1 | 2 | 3;
}

export interface BrandInfo {
  id: BrandId;
  name: string;
  origin: string;
  tagline: string;
  summary: string;
  featuredId: string;
}
