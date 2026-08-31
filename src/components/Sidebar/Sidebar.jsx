import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuBrainCircuit, LuX } from 'react-icons/lu';
import { useSidebar } from '../../context/SidebarContext';
import { primaryNavItems, secondaryNavItems, logoutItem } from './sidebarConfig';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const { isMobileOpen, closeMobile } = useSidebar();

  const handleLogout = () => {
    // Frontend-only stub: clears local session flags.
    // When a backend is connected, call the auth service here instead.
    closeMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className={styles.backdrop}
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${styles.sidebar} ${isMobileOpen ? styles.mobileOpen : ''}`}
        aria-label="Primary navigation"
      >
        <div className={styles.header}>
          <NavLink to="/" className={styles.logo} aria-label="CoachAI home">
            <span className={styles.logoIcon}>
              <LuBrainCircuit size={20} />
            </span>
            <span className={styles.logoText}>
              Coach<span className={styles.logoAccent}>AI</span>
            </span>
          </NavLink>

          <button
            className={styles.closeBtn}
            onClick={closeMobile}
            aria-label="Close navigation menu"
          >
            <LuX size={20} />
          </button>
        </div>

        <p className={styles.menuLabel}>Menu</p>

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {primaryNavItems.map(({ label, path, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          className={styles.activePill}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <Icon size={19} className={styles.navIcon} />
                      <span className={styles.navLabel}>{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footer}>
          <ul className={styles.navList}>
            {secondaryNavItems.map(({ label, path, icon: Icon }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          className={styles.activePill}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <Icon size={19} className={styles.navIcon} />
                      <span className={styles.navLabel}>{label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
            <li>
              <button className={styles.navItem} onClick={handleLogout}>
                <logoutItem.icon size={19} className={styles.navIcon} />
                <span className={styles.navLabel}>{logoutItem.label}</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
