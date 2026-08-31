import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import styles from './PublicLayout.module.css';

export default function PublicLayout() {
  const { pathname } = useLocation();

  return (
    <div className={styles.shell}>
      <Navbar />
      <main key={pathname} className="page-fade" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}
