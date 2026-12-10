import type { ChangeEvent } from 'react';

import type { Units } from '../../types/weather';

import styles from './SearchBar.module.css';

interface UnitsSelectProps {
  units: Units;
  onUnitsChange: (units: Units) => void;
}

function isUnits(value: string): value is Units {
  return value === 'metric' || value === 'imperial';
}

function UnitsSelect({ units, onUnitsChange }: UnitsSelectProps) {
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;

    if (isUnits(value)) {
      onUnitsChange(value);
    }
  }

  return (
    <div className={styles.field}>
      <label htmlFor="units">Units</label>
      <select id="units" name="units" value={units} onChange={handleChange}>
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>
    </div>
  );
}

export { UnitsSelect };
