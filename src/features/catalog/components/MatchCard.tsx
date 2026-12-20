import { Link } from 'react-router';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import TeamBadge from './TeamBadge';
import { formatMatchDay, formatMatchTime } from '@/features/catalog/utils';
import type { Match, Team } from '@/features/catalog/types';

type MatchCardProps = {
  match: Match;
};

function TeamColumn({ team }: { team: Team }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2 text-center">
      <TeamBadge team={team} />
      <span className="line-clamp-2 min-h-10 text-sm font-semibold">{team.country}</span>
    </div>
  );
}

export default function MatchCard({ match }: MatchCardProps) {
  const hasScore = match.homeScore != null && match.awayScore != null;
  const hasPenalties = match.homePenaltyScore != null && match.awayPenaltyScore != null;

  return (
    <Link
      to={`/matches/${match.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-border/60 px-5 py-3">
        <span className="whitespace-nowrap rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
          {match.stage}
          {match.group && ` · ${match.group}`}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-muted-foreground">
          <Calendar className="size-3.5" />
          {formatMatchDay(match.date)} · {formatMatchTime(match.date)}
        </span>
      </div>

      <div className="flex items-center justify-center gap-5 px-5 py-7 pt-8 pb-6">
        <TeamColumn team={match.home} />

        <div className="flex h-12 flex-col items-center justify-center self-start">
          <span
            className={`font-display text-2xl ${
              hasScore ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            {hasScore ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
          </span>
          {hasPenalties ? (
            <span className="mt-0.5 whitespace-nowrap text-[10px] text-muted-foreground">
              Pen. {match.homePenaltyScore} - {match.awayPenaltyScore}
            </span>
          ) : null}
        </div>

        <TeamColumn team={match.away} />
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-border/60 px-5 py-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {match.stadium.name}, {match.stadium.city}
          </p>
          <p className="mt-1 text-sm">
            <span className="text-muted-foreground">Desde </span>
            <span className="whitespace-nowrap font-display text-lg text-accent">
              US$ {Math.min(...match.sectorsPrice.map((s) => Number(s.price)))}
            </span>
          </p>
        </div>

        <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
