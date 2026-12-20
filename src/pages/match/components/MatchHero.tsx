import { Link, useLocation, useNavigate } from 'react-router';
import stadium from '@/assets/stadium-1.webp';
import TeamBadge from '@/features/catalog/components/TeamBadge';
import { formatMatchDay, formatMatchTime } from '@/features/catalog/utils';

import type { Match } from '@/features/catalog/types';

import { ArrowLeft, Calendar, Clock, MapPin, Users } from 'lucide-react';

type MatchHeroProps = {
  match: Match;
};

export default function MatchHero({ match }: MatchHeroProps) {
  const navigate = useNavigate();
  const location = useLocation();
  // Stadium no trae la capacidad total: se suma la de cada sector.
  const capacity = match.stadium.sectors.reduce((total, sector) => total + sector.capacity, 0);
  const hasScore = match.homeScore != null && match.awayScore != null;
  const hasPenalties = match.homePenaltyScore != null && match.awayPenaltyScore != null;

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      {/* Capa 1: la foto */}
      <img src={stadium} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-background/50" />

      {/* Capa 2: el contenido */}
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6">
        <Link
          to="/"
          onClick={(event) => {
            if (location.key !== 'default') {
              event.preventDefault();
              navigate(-1);
            }
          }}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Volver a partidos
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
            {match.stage}
            {match.group && ` · ${match.group}`}
          </span>
          {hasScore ? (
            <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              Finalizado
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-6 sm:gap-10">
          <div className="flex items-center gap-3">
            <TeamBadge team={match.home} size="lg" />
            <span className="font-display text-3xl tracking-wide sm:text-4xl">
              {match.home.country}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span
              className={`font-display text-3xl sm:text-4xl ${
                hasScore ? 'text-foreground' : 'text-muted-foreground'
              }`}
            >
              {hasScore ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
            </span>
            {hasPenalties ? (
              <span className="mt-1 whitespace-nowrap text-xs text-muted-foreground">
                Penales {match.homePenaltyScore} - {match.awayPenaltyScore}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <TeamBadge team={match.away} size="lg" />
            <span className="font-display text-3xl tracking-wide sm:text-4xl">
              {match.away.country}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-4 text-accent" />
            {formatMatchDay(match.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4 text-accent" />
            {formatMatchTime(match.date)} hs
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4 text-accent" />
            {match.stadium.name}, {match.stadium.city}, {match.stadium.country}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-4 text-accent" />
            {capacity.toLocaleString('es-AR')} espectadores
          </span>
        </div>
      </div>
    </section>
  );
}
