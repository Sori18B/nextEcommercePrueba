'use client';
import Image from 'next/image';
import type { Products } from '../interfaces/product.interface';

type Props = {
  product: Products;
  onBuy: (product: Products) => void;
  onSelect?: (product: Products) => void;
};

export default function ProductCard({ product, onBuy, onSelect }: Props) {
  const priceFmt = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: product.currency || 'MXN',
  }).format(product.price);

  const src = product.imageUrl || '/placeholder.png';

  return (
    <div className="rounded-2xl border p-4 bg-white">
      {/* 150x150 fijo, centrado */}
      <div className="mb-3 flex justify-center">
        <div className="relative h-[150px] w-[150px] overflow-hidden rounded-xl">
          <Image
            src={src}
            alt={product.name}
            width={150}
            height={150}
            className="object-cover"
          />
        </div>
      </div>

      <h3 className="text-lg font-semibold">{product.name}</h3>
      {product.description && (
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{product.description}</p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="font-medium">{priceFmt}</span>
        <div className="flex gap-2">
          {onSelect && (
            <button onClick={() => onSelect(product)} className="rounded-xl border px-3 py-2 text-sm">
              Guardar
            </button>
          )}
          <button
            onClick={() => onBuy(product)}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-white"
            style={{ background: 'black' }}
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
