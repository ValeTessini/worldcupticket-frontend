import type { Team } from '../types';

const SIZES = {
  md: 'size-12',
  lg: 'size-16',
};

type TeamBadgeProps = {
  team: Team;
  size?: keyof typeof SIZES;
};

export default function TeamBadge({ team, size = 'md' }: TeamBadgeProps) {
  return (
    <span
      className={`flex ${SIZES[size]} shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-muted shadow-inner`}
    >
      <img
        src={`/flags/${team.flag}.svg`}
        alt={team.country}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
