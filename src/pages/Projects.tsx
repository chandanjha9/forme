import { useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router';
import { Image } from '../components/Image';
import { allTech, projects } from '../content';
import styles from './Projects.module.css';

const subscribe = () => () => {};

export function Projects() {
  const [params, setParams] = useSearchParams();
  // The static HTML is built without a query string, so apply ?tech= only after hydration.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const requested = hydrated ? params.get('tech') : null;
  const active = requested && allTech.includes(requested) ? requested : null;
  const visible = active ? projects.filter((p) => p.meta.tech.includes(active)) : projects;

  const select = (tech: string | null) =>
    setParams(tech ? { tech } : {}, { replace: true });

  return (
    <div className={styles.page}>
      <h1>Projects</h1>

      <div className={styles.filters} role="group" aria-label="Filter projects by technology">
        <button type="button" aria-pressed={!active} onClick={() => select(null)}>
          All
        </button>
        {allTech.map((tech) => (
          <button key={tech} type="button" aria-pressed={active === tech} onClick={() => select(tech)}>
            {tech}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {active ? `Showing ${visible.length} of ${projects.length} projects, built with ${active}` : ''}
      </p>

      <ul className={styles.grid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map(({ slug, meta }, index) => (
            <motion.li
              key={slug}
              layout="position"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Link to={`/projects/${slug}`} className={styles.card}>
                <Image
                  name={meta.screenshots[0].image}
                  alt=""
                  sizes="(min-width: 48rem) 35rem, 90vw"
                  priority={index < 2}
                />
                <span className={styles.label}>
                  <span className={styles.title}>{meta.title}</span>
                  <span className={styles.summary}>{meta.summary}</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
