import { site } from '../../content/site';
import button from '../components/Button.module.css';
import { Image } from '../components/Image';
import styles from './About.module.css';

export function About() {
  return (
    <div className={styles.page}>
      <h1>About</h1>

      <div className={styles.portrait}>
        <Image name="portrait" alt={`Portrait of ${site.name}`} sizes="(min-width: 48rem) 26rem, 90vw" priority />
      </div>

      <div className={styles.bio}>
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className={button.button} href={`${import.meta.env.BASE_URL}resume.pdf`} download>
          Download resume (PDF)
        </a>
      </div>

      <section className={styles.skills} aria-labelledby="skills">
        <h2 id="skills">Skills and tools</h2>
        <dl>
          {site.skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
