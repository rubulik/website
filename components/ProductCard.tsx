import styles from './ProductCard.module.css';

interface Product {
  name: string;
  image: string;
  price: string;
}

export default function ProductCard({ name, image, price }: Product) {
  const whatsappLink = `https://wa.me/62895400240003?text=${encodeURIComponent(
    `Halo, saya berminat untuk memesan ${name}. Mohon informasi lebih lanjut, terima kasih.`
  )}`;

  return (
    <div className={styles.card}>
      {/* 🟩 Tambahkan wrapper di sini */}
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} />
      </div>

      <h3>{name}</h3>
      <p>{price}</p>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.btn}
      >
        Checkout via WhatsApp
      </a>
    </div>
  );
}
