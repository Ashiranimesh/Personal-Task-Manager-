import type { ReactNode } from 'react';

interface StatusMessageProps {
  type?: 'info' | 'error';
  children: ReactNode;
}

function StatusMessage({ type = 'info', children }: StatusMessageProps) {
  return (
    <p className={`status status-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}

export default StatusMessage;