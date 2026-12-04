import { ImagePlus, LoaderCircle, Trash2 } from 'lucide-react';
import { useId, useState, type ChangeEvent } from 'react';
import { getErrorMessage } from '../../../services/ApiError';
import { imageService } from '../../../services/imageService';
import { resolveImageUrl } from '../../../utils/resolveImageUrl';
import { Button } from '../../ui/Button/Button';
import styles from './ImageUploadField.module.css';

const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp';
const MAX_SIZE_IN_BYTES = 5 * 1024 * 1024;

interface ImageUploadFieldProps {
  value: string | null;
  onChange: (url: string | null) => void;
}

export function ImageUploadField({ value, onChange }: ImageUploadFieldProps) {
  const inputId = useId();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const preview = resolveImageUrl(value);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > MAX_SIZE_IN_BYTES) {
      setError('A imagem deve ter no máximo 5 MB.');
      return;
    }

    setError(null);
    setIsUploading(true);
    try {
      onChange(await imageService.upload(file));
    } catch (uploadError) {
      setError(getErrorMessage(uploadError));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={styles.field}>
      <span className={styles.label}>Foto</span>
      <div className={styles.content}>
        <label htmlFor={inputId} className={styles.preview}>
          {preview ? (
            <img src={preview} alt="Pré-visualização do produto" className={styles.image} />
          ) : (
            <span className={styles.placeholder}>
              {isUploading ? <LoaderCircle className={styles.spinning} /> : <ImagePlus />}
              {isUploading ? 'Enviando...' : 'Escolher foto'}
            </span>
          )}
        </label>
        <input
          id={inputId}
          type="file"
          accept={ACCEPTED_TYPES}
          className="visually-hidden"
          disabled={isUploading}
          onChange={handleFileChange}
        />
        <div className={styles.actions}>
          <p className={styles.hint}>JPG, PNG ou WEBP de até 5 MB. Fotos quadradas ficam mais bonitas.</p>
          {value && (
            <Button variant="ghost" size="sm" icon={<Trash2 size={16} />} onClick={() => onChange(null)}>
              Remover foto
            </Button>
          )}
          {error && <span className={styles.error}>{error}</span>}
        </div>
      </div>
    </div>
  );
}
