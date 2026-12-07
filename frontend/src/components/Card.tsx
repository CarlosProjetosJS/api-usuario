import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  value?: number | string;
  icon?: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
}

export const Card = ({
  title,
  value,
  icon,
  subtitle,
  children,
  className,
}: CardProps) => {
  if (icon && title && value !== undefined) {
    return (
      <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-6 ${className || ''}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
            {icon}
          </div>
          <div>
            {subtitle && (
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{subtitle}</p>
            )}
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>
        </div>
        <div className="mt-2">
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-6 ${className || ''}`}>
      {icon && title && (
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
            {icon}
          </div>
          <div>
            {subtitle && (
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{subtitle}</p>
            )}
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>
        </div>
      )}
      {title && !icon && <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>}
      {value !== undefined && (
        <div className="mt-2">
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};
