import { Form } from 'react-router';
import styles from './CharacterSearch.module.css';

interface CharacterSearchProps {
  search: string;
}

function CharacterSearch({ search }: CharacterSearchProps) {
  return (
    <Form key={search} method="get" action="/" className={styles.form}>
      <label htmlFor="character-search">Search characters</label>

      <div className={styles.controls}>
        <input
          id="character-search"
          type="search"
          name="search"
          defaultValue={search}
          placeholder="Enter character name..."
          onChange={(event) => {
            if (!event.currentTarget.value) {
              event.currentTarget.form?.requestSubmit();
            }
          }}
        />

        <input type="hidden" name="page" value="1" />

        <button type="submit">Search</button>
      </div>
    </Form>
  );
}

export { CharacterSearch };
