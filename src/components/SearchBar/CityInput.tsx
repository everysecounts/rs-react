import styles from './SearchBar.module.css';

interface CityInputProps {
  city: string;
  onCityChange: (city: string) => void;
}

function CityInput({ city, onCityChange }: CityInputProps) {
  return (
    <div className={styles.field}>
      <label htmlFor="city">City</label>
      <input
        id="city"
        name="city"
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
      />
    </div>
  );
}

export { CityInput };
