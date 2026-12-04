import { Check, Pencil, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { Campaign, CampaignRequest } from '../../../models/campaign';
import { Button } from '../../ui/Button/Button';
import { Switch } from '../../ui/Switch/Switch';
import { TextField } from '../../ui/TextField/TextField';
import styles from './CampaignRow.module.css';

interface CampaignRowProps {
  campaign: Campaign;
  disabled: boolean;
  onUpdate: (campaign: Campaign, request: CampaignRequest) => Promise<boolean>;
  onDelete: (campaign: Campaign) => void;
}

export function CampaignRow({ campaign, disabled, onUpdate, onDelete }: CampaignRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(campaign.name);

  const cancelEditing = () => {
    setName(campaign.name);
    setIsEditing(false);
  };

  const handleRename = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (await onUpdate(campaign, { name: name.trim(), active: campaign.active })) setIsEditing(false);
  };

  return (
    <li className={styles.row}>
      {isEditing ? (
        <form className={styles.editForm} onSubmit={handleRename}>
          <TextField
            id={`campaign-name-${campaign.id}`}
            label="Nome da promoção"
            hideLabel
            value={name}
            maxLength={60}
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
          <Button type="submit" size="sm" icon={<Check size={15} />} disabled={disabled || !name.trim()}>
            Salvar
          </Button>
          <Button variant="ghost" size="sm" icon={<X size={15} />} onClick={cancelEditing}>
            Cancelar
          </Button>
        </form>
      ) : (
        <>
          <div className={styles.info}>
            <span className={styles.name}>{campaign.name}</span>
            <span className={styles.slug}>/?campaign={campaign.slug}</span>
          </div>
          <div className={styles.actions}>
            <Switch
              id={`campaign-active-${campaign.id}`}
              label={campaign.active ? 'Ativa' : 'Inativa'}
              checked={campaign.active}
              disabled={disabled}
              onChange={(active) => onUpdate(campaign, { name: campaign.name, active })}
            />
            <Button variant="secondary" size="sm" icon={<Pencil size={15} />} disabled={disabled} onClick={() => setIsEditing(true)}>
              Renomear
            </Button>
            <Button
              variant="danger"
              size="sm"
              icon={<Trash2 size={15} />}
              disabled={disabled}
              aria-label={`Excluir ${campaign.name}`}
              onClick={() => onDelete(campaign)}
            />
          </div>
        </>
      )}
    </li>
  );
}
