import { useOutlet } from 'react-router';

function CharactersPage() {
  const outlet = useOutlet();

  return outlet;
}

export { CharactersPage };
