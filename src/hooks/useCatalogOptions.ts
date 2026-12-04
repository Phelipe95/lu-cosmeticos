import { catalogService } from '../services/catalogService';
import { useAsync } from './useAsync';

export function useCatalogOptions() {
  return useAsync((signal) => catalogService.getOptions(signal), []);
}
