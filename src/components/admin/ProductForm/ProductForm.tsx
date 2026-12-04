import { Save } from 'lucide-react';
import { useProductForm } from '../../../hooks/useProductForm';
import type { Campaign } from '../../../models/campaign';
import type { CatalogOptions } from '../../../models/option';
import type { Product } from '../../../models/product';
import { Alert } from '../../ui/Alert/Alert';
import { Button } from '../../ui/Button/Button';
import { SelectField } from '../../ui/SelectField/SelectField';
import { Switch } from '../../ui/Switch/Switch';
import { TextAreaField } from '../../ui/TextAreaField/TextAreaField';
import { TextField } from '../../ui/TextField/TextField';
import { CampaignSelector } from '../CampaignSelector/CampaignSelector';
import { ImageUploadField } from '../ImageUploadField/ImageUploadField';
import styles from './ProductForm.module.css';

interface ProductFormProps {
  product: Product | null;
  options: CatalogOptions;
  campaigns: Campaign[];
  onSaved: (product: Product) => void;
  onCancel: () => void;
}

export function ProductForm({ product, options, campaigns, onSaved, onCancel }: ProductFormProps) {
  const { values, errors, formError, isSubmitting, setField, submit } = useProductForm(product, onSaved);

  const selects = [
    { field: 'type', label: 'Tipo', options: options.types },
    { field: 'brand', label: 'Marca', options: options.brands },
    { field: 'category', label: 'Categoria', options: options.categories },
    { field: 'gender', label: 'Gênero', options: options.genders },
  ] as const;

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      {formError && <Alert>{formError}</Alert>}

      <ImageUploadField value={values.imageUrl} onChange={(imageUrl) => setField('imageUrl', imageUrl)} />

      <TextField
        id="product-name"
        label="Nome"
        placeholder="Ex: Kit Natal Essencial"
        maxLength={120}
        value={values.name}
        error={errors.name}
        onChange={(event) => setField('name', event.target.value)}
      />

      <TextAreaField
        id="product-description"
        label="Descrição"
        placeholder="Descreva o produto ou os itens que vêm no kit"
        maxLength={1000}
        value={values.description}
        error={errors.description}
        hint={`${values.description.length}/1000 caracteres`}
        onChange={(event) => setField('description', event.target.value)}
      />

      <div className={styles.grid}>
        {selects.map((select) => (
          <SelectField
            key={select.field}
            id={`product-${select.field}`}
            label={select.label}
            placeholder="Selecione"
            options={select.options}
            value={values[select.field]}
            error={errors[select.field]}
            onChange={(value) => setField(select.field, value)}
          />
        ))}
      </div>

      <div className={styles.grid}>
        <TextField
          id="product-price"
          label="Preço (R$)"
          inputMode="decimal"
          placeholder="89,90"
          value={values.price}
          error={errors.price}
          onChange={(event) => setField('price', event.target.value)}
        />
        <TextField
          id="product-sale-price"
          label="Preço promocional (R$)"
          inputMode="decimal"
          placeholder="Opcional"
          hint="Deixe vazio se não estiver em promoção."
          value={values.salePrice}
          error={errors.salePrice}
          onChange={(event) => setField('salePrice', event.target.value)}
        />
      </div>

      <CampaignSelector
        campaigns={campaigns}
        selectedIds={values.campaignIds}
        onChange={(campaignIds) => setField('campaignIds', campaignIds)}
      />

      <Switch
        id="product-available"
        label="Disponível para venda"
        checked={values.available}
        onChange={(available) => setField('available', available)}
      />

      <div className={styles.actions}>
        <Button variant="ghost" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" icon={<Save size={18} />} disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : 'Salvar'}
        </Button>
      </div>
    </form>
  );
}
