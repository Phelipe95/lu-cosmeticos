import { Heart } from 'lucide-react';
import type { Campaign } from '../../../models/campaign';
import { Chip } from '../../ui/Chip/Chip';
import styles from './CampaignSelector.module.css';

interface CampaignSelectorProps {
  campaigns: Campaign[];
  selectedIds: number[];
  onChange: (selectedIds: number[]) => void;
}

export function CampaignSelector({ campaigns, selectedIds, onChange }: CampaignSelectorProps) {
  const toggle = (id: number) => {
    onChange(selectedIds.includes(id) ? selectedIds.filter((selectedId) => selectedId !== id) : [...selectedIds, id]);
  };

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Promoções / datas especiais</legend>
      {campaigns.length === 0 ? (
        <p className={styles.empty}>Nenhuma promoção cadastrada. Crie na aba "Promoções".</p>
      ) : (
        <div className={styles.chips}>
          {campaigns.map((campaign) => (
            <Chip
              key={campaign.id}
              selected={selectedIds.includes(campaign.id)}
              icon={<Heart size={14} />}
              onClick={() => toggle(campaign.id)}
            >
              {campaign.name}
              {!campaign.active && ' (inativa)'}
            </Chip>
          ))}
        </div>
      )}
    </fieldset>
  );
}
