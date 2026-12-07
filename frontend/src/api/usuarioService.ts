import axios, { AxiosInstance } from 'axios';
import type { Usuario, UsuarioFormData, UsuarioUpdateData } from '../types/usuario';

const BASE_URL = (import.meta as any).env.VITE_API_URL || '/api';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const handleError = (error: any): never => {
  if (error.code === 'ERR_NETWORK') {
    throw new Error('Não foi possível conectar ao servidor. Verifique se a API está rodando.');
  }
  if (error.response) {
    throw new Error(
      error.response.data?.message || `Erro ${error.response.status}: ${error.response.statusText}`
    );
  }
  throw new Error('Ocorreu um erro inesperado.');
};

export const usuarioService = {
  async buscarUsuarios(): Promise<Usuario[]> {
    try {
      const response = await api.get<Usuario[]>('/usuarios');
      return response.data;
    } catch (error) {
      handleError(error);
      return [] as Usuario[];
    }
  },

  async salvarUsuario(dados: UsuarioFormData): Promise<Usuario> {
    try {
      const response = await api.post<Usuario>('/usuarios', dados);
      return response.data;
    } catch (error) {
      handleError(error);
      return {} as Usuario;
    }
  },

  async atualizarUsuario(dados: UsuarioUpdateData): Promise<Usuario> {
    try {
      const response = await api.put<Usuario>('/usuarios', dados);
      return response.data;
    } catch (error) {
      handleError(error);
      return {} as Usuario;
    }
  },

  async deletarUsuario(id: string): Promise<void> {
    try {
      await api.delete('/usuarios', { params: { id } });
    } catch (error) {
      handleError(error);
      return;
    }
  },
};

export default usuarioService;
