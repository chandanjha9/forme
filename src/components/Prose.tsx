import styles from './Prose.module.css';

/** Renders HTML compiled from the Markdown files in content/. */
export function Prose({ html }: { html: string }) {
  return <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />;
}
