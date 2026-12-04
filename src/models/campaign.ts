export interface Campaign {
  id: number;
  name: string;
  slug: string;
  active: boolean;
}

export interface CampaignRequest {
  name: string;
  active: boolean;
}
