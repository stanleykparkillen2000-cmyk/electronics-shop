'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/utils';
import { toast } from 'sonner';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const discountedPrice = product.discount_percentage
    ? Math.round(product.price * (1 - product.discount_percentage / 100) * 100) / 100
    : product.price;

  const avgRating = product.average_rating ?? product.rating ?? 0;
  const reviewCount = product.review_count ?? 0;
    const primaryImage = product.primary_image_url ?? product.images?.[0]?.image_url ?? (product as any).product_images?.[0]?.image_url;

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      discount_price: product.discount_percentage ? discountedPrice : undefined,
      image_url: primaryImage,
      quantity: 1,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="group relative flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <Link href={`/products/${product.id}`} className="relative h-48 w-full overflow-hidden bg-muted block">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            No image
          </div>
        )}
        {product.discount_percentage && product.discount_percentage > 0 && (
          <Badge className="absolute top-2 right-2 bg-destructive text-white">
            -{product.discount_percentage}%
          </Badge>
        )}
        {product.stock_quantity === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wide">
          {product.category_name ?? product.category?.name}
        </p>

        <Link href={`/products/${product.id}`}>
          <h3 className="mt-1 font-semibold text-foreground hover:text-primary line-clamp-2 transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.brand && (
          <p className="mt-1 text-sm text-muted-foreground">By {product.brand}</p>
        )}

        {reviewCount > 0 && (
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}
              />
            ))}
            <span className="text-xs text-muted-foreground">({reviewCount})</span>
          </div>
        )}

        <div className="flex-1" />

        <div className="mt-4 mb-3">
          {product.discount_percentage && product.discount_percentage > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">{formatPrice(discountedPrice)}</span>
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
            </div>
          ) : (
            <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          )}
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={product.stock_quantity === 0}
          className="w-full gap-2"
          size="sm"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
