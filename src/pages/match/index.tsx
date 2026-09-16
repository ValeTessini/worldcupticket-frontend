import { useParams } from 'react-router';
import MatchHero from '@/pages/match/components/MatchHero';
import { useMatch } from '@/features/catalog/hooks/useMatch';
import StateCard from '@/shared/components/StateCard';
import SectorPicker from './components/SectorPicker';

import { LoaderCircle, TriangleAlert } from 'lucide-react';

export default function MatchPage() {
  const { id } = useParams();
  const { match, loading, error } = useMatch(id!);

  if (loading) {
    return (
      <StateCard
        icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
        title="Buscando partido"
        description="Esto puede tardar unos segundos."
      />
    );
  }

  if (error || !match) {
    return (
      <StateCard
        icon={<TriangleAlert className="size-8 text-destructive" />}
        title="No pudimos cargar el partido"
        description={error || 'Puede que ya no exista.'}
      />
    );
  }

  return (
    <>
      <MatchHero match={match} />
      <SectorPicker match={match} />
    </>
  );
}
