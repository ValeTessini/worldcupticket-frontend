import type { Match } from '@/features/catalog/types';
import MatchCard from './MatchCard';

type MatchGridProps = {
  matches: Match[];
};

export default function MatchGrid({ matches }: MatchGridProps) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}
