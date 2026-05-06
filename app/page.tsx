"use client";

import Navbar from "@/components/Navbar";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

export default function Home() {
  // ===== COUNT UP =====
  const [years, setYears] = useState(0);
  const [customers, setCustomers] = useState(0);

  useEffect(() => {
    const yearTarget = 9;
    const customerTarget = 100;

    const interval = setInterval(() => {
      setYears((prev) => (prev < yearTarget ? prev + 1 : prev));
      setCustomers((prev) => (prev < customerTarget ? prev + 2 : prev));
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // ===== SCROLL ANIMATION =====
  const heroRef = useRef<HTMLElement | null>(null);
  const highlightRef = useRef<HTMLElement | null>(null);
  const clientRef = useRef<HTMLElement | null>(null);
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const elements = [
      heroRef.current,
      highlightRef.current,
      clientRef.current,
      ctaRef.current,
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section
        ref={heroRef}
        className={`${styles.hero} ${styles.animateLeft}`}
      >
        <div className={styles.heroText}>
          <h1>
            Tampil <span>Menarik</span> di Setiap Kesempatan
          </h1>
          <p>
            Wujudkan gaya dan kebutuhan Anda dengan produk serta layanan berkualitas dari{" "}
            <strong>Rubulik</strong>.
          </p>
          <Link href="/products" className={styles.cta}>
            Jelajahi Koleksi Kami
          </Link>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section
        ref={highlightRef}
        className={`${styles.highlights} ${styles.animateRight}`}
      >
        <div className={styles.highlightItem}>
          <h3>{years}+ Tahun Pengalaman</h3>
          <p>Melayani pelanggan dari seluruh Indonesia sejak 2014.</p>
        </div>

        <div className={styles.highlightItem}>
          <h3>{customers}+ Pelanggan Puas</h3>
          <p>Telah mempercayakan penampilan mereka kepada kami.</p>
        </div>

        <div className={styles.highlightItem}>
          <h3>Kualitas Premium</h3>
          <p>Setiap detail dikerjakan dengan standar tinggi untuk hasil terbaik.</p>
        </div>
      </section>

      {/* CLIENTS */}
      <section
        ref={clientRef}
        className={`${styles.clients} ${styles.animateLeft}`}
      >
        <h2>Dipercaya oleh Klien dari Berbagai Daerah</h2>

        <div className={styles.clientGrid}>
          <div className={styles.clientCard}>Sekolah Dasar</div>
          <div className={styles.clientCard}>Sekolah Menengah Pertama</div>
          <div className={styles.clientCard}>Sekolah Menengah Atas</div>
          <div className={styles.clientCard}>Sekolah Menengah Kejuruan</div>
          <div className={styles.clientCard}>Universitas</div>
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className={`${styles.ctaSection} ${styles.animateRight}`}
      >
        <h2>Siap Berkarya Bersama Rubulik?</h2>
        <p>
          Temukan produk dan layanan berkualitas yang dirancang untuk memenuhi kebutuhan gaya dan produksi Anda.
        </p>
        <Link href="/products" className={styles.ctaPrimary}>
          Jelajahi Sekarang
        </Link>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Rumah Busana Ulum Ikmal</p>
      </footer>
    </>
  );
}