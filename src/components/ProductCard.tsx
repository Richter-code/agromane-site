import { Product } from "../data/products";
import { formatPrice } from "../lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          {product.brand && (
            <p className="text-sm text-slate-500 mb-1">{product.brand}</p>
          )}
          <p className="text-sm text-slate-600">{product.subcategory}</p>
          {product.description && (
            <p className="text-xs text-slate-500 mt-1">{product.description}</p>
          )}
        </div>
        <div className="text-right ml-4">
          <div className="price-highlight">{formatPrice(product.price)}</div>
          <div className="text-xs text-slate-500">{product.unit}</div>
          {!product.available && (
            <span className="text-xs text-red-500 block mt-1">Indisponível</span>
          )}
        </div>
      </div>
    </div>
  );
}