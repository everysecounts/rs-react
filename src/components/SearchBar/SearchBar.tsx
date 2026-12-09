import { useState } from 'react';
import type { SubmitEvent } from 'react';
import styles from './SearchBar.module.css';

type Units = 'metric' | 'imperial';

interface SearchBarProps {
  onSearch: (data: { city: string; units: Units }) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!city.trim()) return;

    onSearch({ city: city.trim(), units });
  }

  return (
    <section>
      <h2 className={styles.title}>Search</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="units">Units</label>
          <select
            id="units"
            name="units"
            value={units}
            onChange={(event) => setUnits(event.target.value as 'metric' | 'imperial')}
          >
            <option value="metric">Metric (°C)</option>
            <option value="imperial">Imperial (°F)</option>
          </select>
        </div>

        <button className={styles.button} type="submit">
          Search
        </button>
      </form>
    </section>
  );
}

export { SearchBar };
