import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import { usuarioService } from '../api/usuarioService';
import type { Usuario } from '../types/usuario';
import { Card } from '../components/Card';
import { UserTable } from '../components/UserTable';
import { Toast } from '../components/Toast';

export const UserList = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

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

  const handleEdit = (user: Usuario) => {
    navigate(`/usuarios/editar/${user.id}`);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Usuários</h1>
          <p className="text-gray-600 mt-1">
            Gerencie os usuários cadastrados no sistema.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Card title="Total" value={users.length} icon={<Users className="w-6 h-6 text-primary-600" />} subtitle="usuários cadastrados" />
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-8 w-8 text-primary-600 rounded-full border-t-2 border-b-2 border-primary-200"></div>
        </div>
      )}

      {!loading && error && (
        <div className="card p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Não foi possível conectar à API</h3>
          <p className="text-gray-500 text-sm mb-6">{error}</p>
          <button
            onClick={carregarUsuarios}
            className="btn-primary flex items-center justify-center gap-2 mx-auto"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Tentar Novamente
          </button>
        </div>
      )}

      {!loading && !error && (
        <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      {toast && (
        <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />
      )}
    </div>
  );
};
