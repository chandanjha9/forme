import { Link, useParams } from 'react-router';
import button from '../components/Button.module.css';
import { Image } from '../components/Image';
import { Prose } from '../components/Prose';
import { projects } from '../content';
import { NotFound } from './NotFound';
import styles from './Project.module.css';

export function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;

  const { meta, html } = project;
  const [cover, ...screenshots] = meta.screenshots;
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <h1>{meta.title}</h1>
        <p>{meta.summary}</p>
        <a className={button.button} href={meta.url}>
          Visit the live project
        </a>
      </header>

      <Screenshot {...cover} priority />

      <div className={styles.body}>
        <dl className={styles.details}>
          <div>
            <dt>Client</dt>
            <dd>{meta.client}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{meta.year}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>
              <ul>
                {meta.tech.map((tech) => (
                  <li key={tech}>
                    <Link to={`/projects?tech=${encodeURIComponent(tech)}`}>{tech}</Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <Prose html={html} />
      </div>

      <div className={styles.screenshots}>
        {screenshots.map((shot) => (
          <Screenshot key={shot.image} {...shot} />
        ))}
      </div>

      {next !== project && (
        <nav className={styles.next} aria-label="More projects">
          <span>Next project</span>
          <Link to={`/projects/${next.slug}`}>{next.meta.title}</Link>
        </nav>
      )}
    </article>
  );
}

function Screenshot(props: { image: string; alt: string; caption: string; priority?: boolean }) {
  return (
    <figure className={styles.figure}>
      <Image name={props.image} alt={props.alt} sizes="(min-width: 78rem) 72rem, 92vw" priority={props.priority} />
      <figcaption>{props.caption}</figcaption>
    </figure>
  );
}
