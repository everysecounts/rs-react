import { useState } from 'react';
import type { SubmitEvent } from 'react';

import { CityInput } from './CityInput';
import { UnitsSelect } from './UnitsSelect';
import styles from './SearchBar.module.css';

import type { SearchData, Units } from '../../types/weather';

interface SearchBarProps {
  onSearch: (data: SearchData) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedCity = city.trim();

    if (trimmedCity) {
      onSearch({ city: trimmedCity, units });
    }
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Search</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <CityInput city={city} onCityChange={setCity} />
        <UnitsSelect units={units} onUnitsChange={setUnits} />

        <button className={styles.button} type="submit">
          Search
        </button>
      </form>
    </section>
  );
}

export { SearchBar };
