// pages/index.tsx  (o la ruta donde quieras listar)
import ProductCard from '@/app/components/ProductCard';
import { useProducts } from '@/app/hooks/useProducts';

export default function ProductosPage() {
  const { data: products = [], isLoading, isError } = useProducts();

  if (isLoading) return <p>Cargando…</p>;
  if (isError)   return <p>Error al cargar productos</p>;
  if (products.length === 0) return <p>No hay productos.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onSelect={(prod) => {
            // opcional: guarda en localStorage / panel de depuración
            // saveSelected(prod)
          }}
          onBuy={(prod) => {
            // aquí después llamas tu POST /checkout/session (useMutation)
            // handleCheckout(prod.stripePriceId)
            console.log('Comprar →', prod.id, prod.stripePriceId);
          }}
        />
      ))}
    </div>
  );
}
