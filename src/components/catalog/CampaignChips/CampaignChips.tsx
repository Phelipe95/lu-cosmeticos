import { Flame, Heart, Sparkles } from 'lucide-react';
import type { Campaign } from '../../../models/campaign';
import { Chip } from '../../ui/Chip/Chip';
import styles from './CampaignChips.module.css';

interface CampaignChipsProps {
  campaigns: Campaign[];
  selectedCampaign: string;
  onSale: boolean;
  onSelectCampaign: (slug: string) => void;
  onToggleSale: () => void;
  onShowAll: () => void;
}

export function CampaignChips({
  campaigns,
  selectedCampaign,
  onSale,
  onSelectCampaign,
  onToggleSale,
  onShowAll,
}: CampaignChipsProps) {
  return (
    <div className={styles.chips} role="group" aria-label="Promoções e datas especiais">
      <Chip selected={!selectedCampaign && !onSale} icon={<Sparkles size={15} />} onClick={onShowAll}>
        Tudo
      </Chip>
      <Chip selected={onSale} icon={<Flame size={15} />} onClick={onToggleSale}>
        Em promoção
      </Chip>
      {campaigns.map((campaign) => {
        const isSelected = selectedCampaign === campaign.slug;
        return (
          <Chip
            key={campaign.id}
            selected={isSelected}
            icon={<Heart size={15} />}
            onClick={() => onSelectCampaign(isSelected ? '' : campaign.slug)}
          >
            {campaign.name}
          </Chip>
        );
      })}
    </div>
  );
}
