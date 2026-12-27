import { site } from '../../content/site';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <ul>
        {site.social.map((link) => (
          <li key={link.label}>
            <a href={link.url}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
