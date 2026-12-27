import { Link } from 'react-router';
import { site } from '../../content/site';
import button from '../components/Button.module.css';
import { Image } from '../components/Image';
import styles from './Home.module.css';

export function Home() {
  return (
    <div className={styles.intro}>
      <div className={styles.text}>
        <h1>{site.headline}</h1>
        <p>{site.intro}</p>
        <Link to="/projects" className={button.button}>
          View projects
        </Link>
      </div>
      <div className={styles.headshot}>
        <Image name="headshot" alt={`Headshot of ${site.name}`} sizes="(min-width: 48rem) 24rem, 9rem" priority />
      </div>
    </div>
  );
}
