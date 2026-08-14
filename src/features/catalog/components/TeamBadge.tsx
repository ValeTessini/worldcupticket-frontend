import type { Team } from '../types';

export default function TeamBadge({ team }: { team: Team }) {
  return (
    <span
      className="inline-flex size-16 shrink-0 items-center justify-center rounded-full border border-white/25 font-display text-sm tracking-wider text-white shadow-inner"
      style={{ backgroundColor: team.color }}
    >
      {team.code}
    </span>
  );
}
