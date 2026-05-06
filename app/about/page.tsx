import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import styles from "./about.module.css";
import Image from "next/image";

export const metadata = {
  title: {
    default: "About",
  },
};

export default function About() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Tentang <span>Kami</span></h1>
          <p>
            Rubulik adalah tempat pembuatan dan konveksi busana
            yang mengutamakan kualitas, kenyamanan, dan ketelitian dalam setiap jahitan.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className={styles.aboutSection}>
        <div className={styles.textArea}>
          <h2>Siapa Kami?</h2>
          <p>
            Berdiri sejak tahun 2014, <strong>Rubulik</strong> melayani pembuatan
            berbagai jenis busana, baik untuk kebutuhan pribadi maupun seragam kerja.
            Kami juga menerima pesanan dalam jumlah kecil maupun besar.
          </p>
          <p>
            Dengan tenaga jahit yang berpengalaman dan penggunaan bahan berkualitas, kami berkomitmen menghadirkan hasil yang rapi, nyaman dipakai, serta tahan lama. 
            Setiap potongan dan detail kami kerjakan dengan penuh perhatian, agar setiap produk yang keluar dari Rubulik mencerminkan kerapian, ketelitian, dan kepuasan pelanggan.
          </p>
        </div>

        <div className={styles.imageArea}>
          <Image
            src="https://images.unsplash.com/photo-1520974735194-9e0ce9c45f6e?auto=format&fit=crop&w=800&q=80"
            alt="Tentang Rubulik"
            width={500}
            height={400}
            className={styles.aboutImage}
          />
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Rumah Busana Ulum Ikmal</p>
      </footer>
    </>
  );
}
