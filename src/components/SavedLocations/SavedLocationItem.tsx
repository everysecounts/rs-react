import { useSavedLocationRefresh } from './useSavedLocationRefresh';

import { formatUpdatedAt } from '../../services/formatUpdatedAt';
import { getWeatherDescription } from '../../services/weatherCodes';
import type { SavedLocation } from '../../types/weather';
import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../reducers/savedLocations';

import styles from './SavedLocations.module.css';

interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
}

interface SavedLocationDetailsProps {
  location: SavedLocation;
}

interface SavedLocationActionsProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
}

interface SavedLocationStatusProps {
  location: SavedLocation;
}

function SavedLocationStatus({ location }: SavedLocationStatusProps) {
  if (location.status === 'loading') {
    return (
      <p className={styles.status}>
        <output>Updating weather…</output>
      </p>
    );
  }

  if (location.status === 'idle') {
    return <p className={styles.status}>Not updated yet</p>;
  }

  if (location.status === 'success' && location.weather) {
    return (
      <p className={styles.status}>Updated at {formatUpdatedAt(location.weather.fetchedAt)}</p>
    );
  }

  if (location.status === 'error') {
    return (
      <p className={styles.status}>
        {location.weather
          ? `Last successful update at ${formatUpdatedAt(location.weather.fetchedAt)}`
          : 'Update failed'}
      </p>
    );
  }

  return null;
}

function SavedLocationDetails({ location }: SavedLocationDetailsProps) {
  const temperature = location.weather
    ? location.units === 'metric'
      ? location.weather.tempC
      : (location.weather.tempC * 9) / 5 + 32
    : null;

  return (
    <div className={styles.details}>
      <div className={styles.heading}>
        <h3 className={styles.name}>{location.name}</h3>
        <span className={styles.units}>{location.units === 'metric' ? '°C' : '°F'}</span>
      </div>

      {temperature !== null && (
        <p className={styles.temperature}>
          {temperature.toFixed(1)} {location.units === 'metric' ? '°C' : '°F'}
        </p>
      )}

      {location.weather && (
        <p className={styles.code}>{getWeatherDescription(location.weather.code)}</p>
      )}

      <SavedLocationStatus location={location} />

      {location.error && (
        <p className={styles.error} role="alert">
          {location.error}
        </p>
      )}
    </div>
  );
}

function SavedLocationActions({ location, dispatch }: SavedLocationActionsProps) {
  return (
    <div className={styles.actions}>
      <button
        className={styles.refreshButton}
        type="button"
        disabled={location.status === 'loading'}
        onClick={() =>
          dispatch({
            type: 'REFETCH_START',
            payload: { id: location.id },
          })
        }
      >
        {location.status === 'loading' ? 'Updating…' : 'Refresh'}
      </button>

      <button
        className={styles.removeButton}
        type="button"
        onClick={() =>
          dispatch({
            type: 'REMOVE_LOCATION',
            payload: { id: location.id },
          })
        }
        aria-label={`Remove ${location.name}`}
      >
        Remove
      </button>
    </div>
  );
}

function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  useSavedLocationRefresh(location, dispatch);

  return (
    <li className={styles.item}>
      <SavedLocationDetails location={location} />
      <SavedLocationActions location={location} dispatch={dispatch} />
    </li>
  );
}

export { SavedLocationItem };
