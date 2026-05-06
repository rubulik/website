import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: {
    default: "Products",
  },
};

const products = [
  { name: "T-Shirt", image: "/tshirt.jpg", price: "Rp 85.000" },
  { name: "Jersey", image: "/jersey.jpg", price: "Rp 100.000" },
  { name: "Kemeja Lapangan", image: "/tactical.jpg", price: "Rp 175.000" },
  { name: "Jaket Varsity", image: "/varsity.jpg", price: "Rp 300.000" },
];

export default function Products() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Produk Kami</h1>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {products.map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </>
  );
}
