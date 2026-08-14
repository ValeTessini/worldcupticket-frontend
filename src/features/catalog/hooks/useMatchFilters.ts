import { useState } from "react";

export function useMatchFilters(allMatches: Match[]) {

  const [query, setQuery] = useState('');
  const [stage, setStage] = useState<Stage | 'Todas'>('Todas');
  const [country, setCountry] = useState<Country | 'Todos'>('Todos');



}
