export interface Car {
  id: number;
  listingIndex?: number;
  brand: string;
  model: string;
  title: string;
  description?: string;
  image?: string;
  images?: string[];
  year?: number;
  fuel?: string;
  transmission?: string;
  engineCc?: number;
  powerHp?: number;
  powerKw?: number;
  mileageKm?: number;
  price?: number;
  priceText?: string;
  salePrice?: number;
  salePriceText?: string;
  currency?: string;
  url?: string;
}
