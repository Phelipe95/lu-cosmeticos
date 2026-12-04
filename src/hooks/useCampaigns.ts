import { campaignService } from '../services/campaignService';
import { useAsync } from './useAsync';

export function useCampaigns(activeOnly: boolean) {
  return useAsync((signal) => campaignService.findAll(activeOnly, signal), [activeOnly]);
}
