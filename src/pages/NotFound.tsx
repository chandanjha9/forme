import { Link } from 'react-router';
import styles from './NotFound.module.css';

export function NotFound() {
  return (
    <div className={styles.page}>
      <h1>There’s nothing at this address.</h1>
      <p>
        The page may have moved. Try <Link to="/projects">projects</Link> or <Link to="/writing">writing</Link>, or go
        back to <Link to="/">the home page</Link>.
      </p>
    </div>
  );
}
