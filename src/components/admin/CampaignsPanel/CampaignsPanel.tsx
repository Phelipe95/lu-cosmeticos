import { Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAsyncAction } from '../../../hooks/useAsyncAction';
import { useCampaigns } from '../../../hooks/useCampaigns';
import type { Campaign, CampaignRequest } from '../../../models/campaign';
import { campaignService } from '../../../services/campaignService';
import { Alert } from '../../ui/Alert/Alert';
import { Button } from '../../ui/Button/Button';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { TextField } from '../../ui/TextField/TextField';
import { CampaignRow } from '../CampaignRow/CampaignRow';
import styles from './CampaignsPanel.module.css';

export function CampaignsPanel() {
  const campaigns = useCampaigns(false);
  const { run, isRunning, feedback } = useAsyncAction();
  const [newName, setNewName] = useState('');

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (await run(() => campaignService.create({ name, active: true }), `Promoção "${name}" criada!`)) {
      setNewName('');
      campaigns.reload();
    }
  };

  const handleUpdate = async (campaign: Campaign, request: CampaignRequest) => {
    const success = await run(() => campaignService.update(campaign.id, request));
    if (success) campaigns.reload();
    return success;
  };

  const handleDelete = async (campaign: Campaign) => {
    const confirmed = window.confirm(
      `Excluir a promoção "${campaign.name}"? Os produtos continuarão cadastrados, apenas sairão desta promoção.`,
    );
    if (confirmed && (await run(() => campaignService.remove(campaign.id), 'Promoção excluída.'))) {
      campaigns.reload();
    }
  };

  return (
    <section className={styles.panel}>
      <p className={styles.intro}>
        Promoções e datas especiais aparecem como atalhos no catálogo (ex: Dia das Mães, Natal). Desative as que não
        estiverem acontecendo para escondê-las do site sem perder o cadastro.
      </p>

      <form className={styles.createForm} onSubmit={handleCreate}>
        <TextField
          id="new-campaign-name"
          label="Nova promoção"
          hideLabel
          placeholder="Nome da nova promoção (ex: Dia das Mães)"
          maxLength={60}
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
        />
        <Button type="submit" icon={<Plus size={18} />} disabled={isRunning || !newName.trim()}>
          Adicionar
        </Button>
      </form>

      {feedback && <Alert variant={feedback.variant}>{feedback.message}</Alert>}

      {campaigns.error && <StatusMessage variant="error" title="Erro ao carregar promoções" description={campaigns.error} />}
      {!campaigns.data && !campaigns.error && <StatusMessage variant="loading" title="Carregando..." />}

      {campaigns.data && (
        <ul className={styles.list}>
          {campaigns.data.map((campaign) => (
            <CampaignRow
              key={`${campaign.id}-${campaign.name}`}
              campaign={campaign}
              disabled={isRunning}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
