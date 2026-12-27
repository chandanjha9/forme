import { Link } from 'react-router';
import { formatDate, posts } from '../content';
import styles from './Writing.module.css';

export function Writing() {
  return (
    <div className={styles.page}>
      <h1>Writing</h1>
      <ul>
        {posts.map(({ slug, meta }) => (
          <li key={slug} className={styles.item}>
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            <div>
              <h2>
                <Link to={`/writing/${slug}`}>{meta.title}</Link>
              </h2>
              <p>{meta.description}</p>
              <p className={styles.tags}>{meta.tags.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
