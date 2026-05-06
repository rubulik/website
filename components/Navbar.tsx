'use client';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.leftSection}>
        <div className={styles.logo}>Rubulik</div>

        <div className={styles.mobileActions}>
          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        <div className={`${styles.links} ${menuOpen ? styles.showMenu : ''}`}>
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/products" onClick={closeMenu}>Products</Link>
          <Link href="/about" onClick={closeMenu}>About</Link>

          {/* Toggle khusus mobile */}
          <div className={styles.mobileToggle}>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Toggle khusus desktop */}
      <div className={styles.desktopToggle}>
        <ThemeToggle />
      </div>
    </nav>
  );
}
