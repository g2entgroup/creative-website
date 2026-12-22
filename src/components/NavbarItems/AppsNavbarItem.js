import {createPortal} from 'react-dom';
import useIsBrowser from '@docusaurus/useIsBrowser';
import React, {useRef} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
  faNewspaper, faBookOpen, faTv, faRobot, faLandmark,
  faCompactDisc, faGamepad, faXmark,
} from '@fortawesome/free-solid-svg-icons';
import styles from './AppsNavbarItem.module.css';

const apps = [
  ['News', 'news', faNewspaper, 'Read the latest platform updates'],
  ['Books', 'books', faBookOpen, 'Read and publish books'],
  ['Creative TV', 'tv', faTv, 'Watch videos and live streams'],
  ['Pixels', 'create', faRobot, 'Create videos with AI'],
  ['Finance', 'finance', faLandmark, 'Manage your creative finances'],
  ['Mixtape', 'mixtape', faCompactDisc, 'Create and share playlists'],
  ['Beat Me', 'beatme', faGamepad, 'Play rhythm challenges'],
];

export default function AppsNavbarItem({mobile}) {
  const isBrowser = useIsBrowser();
  const drawer = useRef(null);
  // The main toolbar keeps the launcher visible at every width.
  if (mobile) return null;

  return (
    <>
      <button type="button" className={styles.button} aria-label="Browse Creative Platform apps"
        aria-haspopup="dialog" onClick={() => drawer.current.showModal()}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
          stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="1" y="1" width="7" height="7" rx="1.5" />
          <rect x="12" y="1" width="7" height="7" rx="1.5" />
          <rect x="1" y="12" width="7" height="7" rx="1.5" />
          <rect x="12" y="12" width="7" height="7" rx="1.5" />
        </svg>
      </button>
      {isBrowser && createPortal(
        <dialog ref={drawer} className={styles.drawer} aria-labelledby="apps-title"
          onClick={event => {
            if (event.target === event.currentTarget) drawer.current.close();
          }}>
          <div className={styles.panel}>
            <header>
              <h2 id="apps-title">Creative Platform</h2>
              <button type="button" className={styles.button} aria-label="Close apps"
                onClick={() => drawer.current.close()}>
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </header>
            <nav aria-label="Creative Platform apps">
              {apps.map(([name, domain, icon, description]) => (
                <a key={domain} href={`https://${domain}.creativeplatform.xyz`}
                  target="_blank" rel="noopener noreferrer">
                  <span className={styles.icon}><FontAwesomeIcon icon={icon} /></span>
                  <span><strong>{name}</strong><small>{description}</small></span>
                </a>
              ))}
            </nav>
          </div>
        </dialog>, document.body)}
    </>
  );
}
