import type { ReactNode } from 'react';

type StateCardProps = {
  icon?: ReactNode;
  title: string;
  description: string;
};

export default function StateCard({ icon, title, description }: StateCardProps) {
  return (
    <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-border py-16 text-center">
      {icon}
      <p className={`font-display text-xl ${icon ? 'mt-4' : ''}`}>{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
