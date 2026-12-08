import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserPlus, RefreshCw, Layout } from 'lucide-react';
import { usuarioService } from '../api/usuarioService';
import type { Usuario } from '../types/usuario';
import { Card } from '../components/Card';
import { UserTable } from '../components/UserTable';
import { Toast } from '../components/Toast';

export const Dashboard = () => {
  const [users, setUsers] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await usuarioService.buscarUsuarios();
      setUsers(data);
    } catch (error: any) {
      setError(error.message || 'Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (user: Usuario) => {
    if (!window.confirm('Tem certeza que deseja excluir este usuário?')) return;
    try {
      await usuarioService.deletarUsuario(user.id!);
      setToast({ type: 'success', message: 'Usuário excluído com sucesso.' });
      setTimeout(() => setToast(null), 5000);
      carregarUsuarios();
    } catch (error: any) {
      setToast({ type: 'error', message: error.message || 'Erro ao excluir usuário.' });
      setTimeout(() => setToast(null), 5000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Gerenciamento de usuários do sistema</p>
        </div>
        <div className="flex gap-3">
          <button
            className="btn-primary flex items-center gap-2"
            onClick={carregarUsuarios}
            disabled={loading}
          >
            <RefreshCw className="w-4 h-4" /> Atualizar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Usuários Cadastrados" value={users.length} icon={<Users className="w-6 h-6 text-primary-600" />} subtitle="Total de registros" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Lista de Usuários</h3>
          </div>
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin h-8 w-8 text-primary-600 rounded-full border-t-2 border-b-2 border-primary-200"></div>
            </div>
          )}
          {!loading && !error && (
            <UserTable users={users} onEdit={(user) => {
              navigate(`/usuarios/editar/${user.id}`);
            }} onDelete={handleDelete} />
          )}
        </div>
        <div className="lg:col-span-1 space-y-6">
          <Card title="Total de Usuários" value={users.length} icon={<Users className="w-6 h-6 text-primary-600" />} subtitle="cadastrados no sistema" />
          <Card title="Último Cadastro" value={users.length > 0 ? users[users.length - 1]?.nome : '—'} icon={<UserPlus className="w-6 h-6 text-green-600" />} subtitle={users.length > 0 ? 'adicionado recentemente' : 'nenhum usuário cadastrado'} />
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-4">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-red-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && (
        <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />
      )}
    </div>
  );
};
