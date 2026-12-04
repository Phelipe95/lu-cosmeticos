import type { Campaign } from './campaign';
import type { Option } from './option';

export interface Product {
  id: number;
  name: string;
  description: string;
  brand: Option;
  category: Option;
  gender: Option;
  type: Option;
  price: number;
  salePrice: number | null;
  currentPrice: number;
  onSale: boolean;
  discountPercentage: number;
  available: boolean;
  imageUrl: string | null;
  campaigns: Campaign[];
  createdAt: string;
}

export interface ProductRequest {
  name: string;
  description: string;
  brand: string;
  category: string;
  gender: string;
  type: string;
  price: number;
  salePrice: number | null;
  imageUrl: string | null;
  available: boolean;
  campaignIds: number[];
}

export const KIT_TYPE = 'KIT';
