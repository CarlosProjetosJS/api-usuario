import { useState, useEffect } from 'react';
import type { Usuario, UsuarioFormData } from '../types/usuario';
import { User, AlertCircle, Save, ArrowLeft } from 'lucide-react';

interface UserFormProps {
  user?: Usuario;
  onSubmit: (data: UsuarioFormData | Usuario) => Promise<void>;
  isLoading?: boolean;
  onBack?: () => void;
}

export const UserForm = ({
  user,
  onSubmit,
  isLoading = false,
  onBack,
}: UserFormProps) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setNome(user.nome);
      setEmail(user.email);
    }
  }, [user]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!nome.trim()) newErrors.nome = 'O nome é obrigatório.';
    if (!email.trim()) newErrors.email = 'O e-mail é obrigatório.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Informe um e-mail válido.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      if (user) {
        await onSubmit({ ...user, nome, email });
      } else {
        await onSubmit({ nome, email });
      }
    } catch (error: any) {
      setServerError(error.message || 'Erro ao salvar usuário.');
    } finally {
      setSubmitting(false);
    }
  };

  const isEditMode = !!user;

  return (
    <div className="card p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-6">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </button>
            )}
            <h2 className="text-xl font-bold text-gray-900">
              {isEditMode ? 'Editar Usuário' : 'Novo Usuário'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Nome completo
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className={`input-field ${
                  errors.nome ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : ''
                }`}
                placeholder="Digite o nome completo"
              />
              {errors.nome && (
                <p className="text-xs text-error-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.nome}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`input-field ${
                  errors.email ? 'border-error-500 focus:ring-error-500 focus:border-error-500' : ''
                }`}
                placeholder="usuario@exemplo.com"
              />
              {errors.email && (
                <p className="text-xs text-error-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.email}
                </p>
              )}
            </div>

            {serverError && (
              <div className="rounded-lg bg-error-50 border border-error-200 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-error-600 mt-0.5" />
                  <p className="text-sm text-error-800">{serverError}</p>
                </div>
              </div>
            )}

            <div className="pt-6 flex justify-end">
              <button
                type="submit"
                disabled={submitting || isLoading}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting || isLoading ? (
                  <>
                    <Save className="w-4 h-4 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    {isEditMode ? 'Atualizar' : 'Cadastrar'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-8 bg-gray-50 rounded-xl">
          <div className="w-32 h-32 rounded-full bg-primary-50 flex items-center justify-center mb-4">
            <User className="w-16 h-16 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {isEditMode ? 'Atualizar dados' : 'Cadastrar novo usuário'}
          </h3>
          <p className="text-gray-500 text-center text-sm">
            {isEditMode
              ? 'Modifique as informações do usuário e salve as alterações.'
              : 'Preencha os campos abaixo para criar um novo usuário no sistema.'}
          </p>
        </div>
      </div>
    </div>
  );
};
