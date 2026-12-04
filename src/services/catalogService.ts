import type { CatalogOptions } from '../models/option';
import { httpClient } from './httpClient';

export const catalogService = {
  getOptions(signal?: AbortSignal): Promise<CatalogOptions> {
    return httpClient.get<CatalogOptions>('/api/catalog/options', { signal });
  },
};
