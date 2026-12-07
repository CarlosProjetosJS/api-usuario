import type { Usuario } from '../types/usuario';

interface UserCardProps {
  user: Usuario;
}

export const UserCard = ({ user }: UserCardProps) => {
  const initials = user.nome
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="card overflow-hidden">
      <div className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
              {initials}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">{user.nome}</h3>
            <p className="text-sm text-gray-500 truncate">{user.email}</p>
          </div>
          <div className="ml-2 bg-gray-100 rounded-full p-2 text-gray-500">
            {user.id && <span className="text-xs font-mono">{user.id.slice(-6)}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};
