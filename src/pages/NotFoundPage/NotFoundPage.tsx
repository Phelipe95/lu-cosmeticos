import { Link } from 'react-router-dom';
import { StatusMessage } from '../../components/ui/StatusMessage/StatusMessage';

export function NotFoundPage() {
  return (
    <div className="container">
      <StatusMessage
        variant="empty"
        title="Página não encontrada"
        description="O endereço que você acessou não existe."
        action={<Link to="/">Voltar para o catálogo</Link>}
      />
    </div>
  );
}
