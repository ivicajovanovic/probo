import type { ReactNode } from 'react';

type GridProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav';
};

export function Grid({ children, className = '', as: Tag = 'div' }: GridProps) {
  return (
    <Tag className={`mx-[5%] grid grid-cols-12 gap-4 ${className}`.trim()}>
      {children}
    </Tag>
  );
}
