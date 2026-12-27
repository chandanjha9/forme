import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { site } from '../../content/site';
import { navigation } from '../routes';
import styles from './Header.module.css';

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();

  useEffect(close, [pathname]);

  // The overlay is for small screens only, so close it if the window grows past them.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 48rem)');
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.name}>
        {site.name}
      </Link>

      <nav className={styles.desktop} aria-label="Main">
        <ul>
          {navigation.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button type="button" className={styles.toggle} aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <span className="visually-hidden">Open menu</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 8h18M3 16h18" />
        </svg>
      </button>

      {/* A native modal dialog traps focus, closes on Escape and returns focus to the button. */}
      <dialog ref={dialog} className={styles.overlay} aria-label="Menu" onClose={() => setOpen(false)}>
        <div className={styles.overlayBar}>
          <span className={styles.name}>{site.name}</span>
          <button type="button" className={styles.toggle} onClick={close}>
            <span className="visually-hidden">Close menu</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul>
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} onClick={close}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
