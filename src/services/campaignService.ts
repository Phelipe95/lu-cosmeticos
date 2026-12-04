import type { Campaign, CampaignRequest } from '../models/campaign';
import { httpClient } from './httpClient';

const BASE_PATH = '/api/campaigns';

export const campaignService = {
  findAll(activeOnly: boolean, signal?: AbortSignal): Promise<Campaign[]> {
    return httpClient.get<Campaign[]>(BASE_PATH, { signal, query: { activeOnly } });
  },

  create(request: CampaignRequest): Promise<Campaign> {
    return httpClient.post<Campaign>(BASE_PATH, request);
  },

  update(id: number, request: CampaignRequest): Promise<Campaign> {
    return httpClient.put<Campaign>(`${BASE_PATH}/${id}`, request);
  },

  remove(id: number): Promise<void> {
    return httpClient.delete(`${BASE_PATH}/${id}`);
  },
};
