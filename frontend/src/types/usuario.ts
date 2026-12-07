export interface Usuario {
  id?: string;
  nome: string;
  email: string;
}

export interface UsuarioFormData {
  nome: string;
  email: string;
}

export type UsuarioUpdateData = Usuario;

export interface ApiError {
  message: string;
  status?: number;
}
