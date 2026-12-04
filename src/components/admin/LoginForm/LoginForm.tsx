import { Lock } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../services/ApiError';
import { BrandLogo } from '../../layout/BrandLogo/BrandLogo';
import { Alert } from '../../ui/Alert/Alert';
import { Button } from '../../ui/Button/Button';
import { TextField } from '../../ui/TextField/TextField';
import styles from './LoginForm.module.css';

export function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(username.trim(), password);
    } catch (loginError) {
      setError(getErrorMessage(loginError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.card} onSubmit={handleSubmit}>
      <BrandLogo size="lg" />
      <h1 className={styles.title}>Área da Lu</h1>
      <p className={styles.subtitle}>Entre para gerenciar produtos, kits e promoções.</p>

      {error && <Alert>{error}</Alert>}

      <TextField
        id="login-username"
        label="Usuário"
        autoComplete="username"
        required
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <TextField
        id="login-password"
        label="Senha"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <Button type="submit" fullWidth icon={<Lock size={18} />} disabled={isSubmitting || !username || !password}>
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </Button>
    </form>
  );
}
