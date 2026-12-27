import { Link, useParams } from 'react-router';
import { Prose } from '../components/Prose';
import { formatDate, posts } from '../content';
import { NotFound } from './NotFound';
import styles from './Post.module.css';

export function Post() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  const { meta, html } = post;
  return (
    <article className={styles.page}>
      <header>
        <h1>{meta.title}</h1>
        <p className={styles.description}>{meta.description}</p>
        <p className={styles.details}>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span>{meta.tags.join(', ')}</span>
        </p>
      </header>
      <Prose html={html} />
      <Link to="/writing" className={styles.back}>
        All writing
      </Link>
    </article>
  );
}
