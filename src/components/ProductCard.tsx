"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-[var(--sable)]/30 transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-4 right-4 rounded-full bg-[var(--dore)] px-3 py-1 text-xs font-semibold text-white">
            Phare
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-[var(--anthracite)]">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-[var(--anthracite-doux)] line-clamp-2">
          {product.description}
        </p>
        {product.price && (
          <p className="mt-3 font-semibold text-[var(--brun-pain)]">{product.price}</p>
        )}
      </div>
    </motion.article>
  );
}
