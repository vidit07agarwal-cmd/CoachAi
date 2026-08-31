import { Outlet, useLocation } from 'react-router-dom';
import { LuMenu } from 'react-icons/lu';
import Sidebar from '../Sidebar';
import { useSidebar } from '../../context/SidebarContext';
import styles from './AppLayout.module.css';

export default function AppLayout() {
  const { toggleMobile } = useSidebar();
  const { pathname } = useLocation();

  return (
    <div className={styles.shell}>
      <Sidebar />

      <div className={styles.content}>
        <button
          className={styles.mobileMenuBtn}
          onClick={toggleMobile}
          aria-label="Open navigation menu"
        >
          <LuMenu size={22} />
        </button>

        <main key={pathname} className={`${styles.main} page-fade`} id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
