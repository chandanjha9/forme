import { useEffect, useRef, useState } from 'react';
import manifest from '../generated/images.json';
import styles from './Image.module.css';

type ImageName = keyof typeof manifest;

interface Props {
  /** Path inside images-src/, without the extension. */
  name: string;
  alt: string;
  /** How wide the image is displayed, in the same syntax as the HTML `sizes` attribute. */
  sizes: string;
  /** Set for images visible as soon as the page opens. Everything else loads lazily. */
  priority?: boolean;
}

export function Image({ name, alt, sizes, priority = false }: Props) {
  const image = manifest[name as ImageName];
  if (!image) throw new Error(`No image called "${name}". Add it to images-src/ and run "npm run images".`);

  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // The image may have finished loading before React attached the onLoad handler.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  const src = (width: number) => `${import.meta.env.BASE_URL}images/${name}-${width}.webp`;

  return (
    <span className={styles.frame} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
      <span className={styles.blur} style={{ backgroundImage: `url(${image.blur})` }} />
      <img
        ref={ref}
        className={loaded ? styles.loaded : undefined}
        // Before src, so that the browser knows to wait before it sees a URL.
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        srcSet={image.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
        src={src(image.widths.at(-1)!)}
        width={image.width}
        height={image.height}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}
