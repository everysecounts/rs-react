import styles from './CurrentWeather.module.css';

import { formatUpdatedAt } from '../../services/formatUpdatedAt';
import { getWeatherDescription } from '../../services/weatherCodes';
import type { WeatherState } from '../../types/weather';

interface CurrentWeatherProps {
  state: WeatherState;
  onSave: () => void;
  isSaved: boolean;
}

function CurrentWeather({ state, onSave, isSaved }: CurrentWeatherProps) {
  return (
    <section className={styles.container} aria-live="polite">
      <h2 className={styles.title}>Current Weather</h2>

      {state.status === 'idle' && <p>Search for a city to see current weather.</p>}

      {state.status === 'loading' && <output>Loading weather for {state.city}...</output>}

      {state.status === 'error' && <p role="alert">{state.message}</p>}

      {state.status === 'success' && (
        <div className={styles.weather}>
          <div>
            <h3>{state.data.city}</h3>

            <p>
              Temperature:{' '}
              {(state.data.units === 'metric'
                ? state.data.tempC
                : (state.data.tempC * 9) / 5 + 32
              ).toFixed(1)}
              {state.data.units === 'metric' ? ' °C' : ' °F'}
            </p>

            <p>{getWeatherDescription(state.data.code)}</p>
            <p>Updated at {formatUpdatedAt(state.data.fetchedAt)}</p>
          </div>

          <button className={styles.saveButton} type="button" onClick={onSave} disabled={isSaved}>
            {isSaved ? 'Already saved' : 'Save location'}
          </button>
        </div>
      )}
    </section>
  );
}

export { CurrentWeather };
