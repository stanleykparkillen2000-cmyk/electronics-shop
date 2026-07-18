'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Heart, Share2, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/utils';
import { toast } from 'sonner';
import type { Product } from '@/types';

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id as string;
  const addItem = useCartStore((state) => state.addItem);

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/products/${productId}`);
        const data = await res.json();
        if (data.success) {
          setProduct(data.data);
          setReviews(data.data.reviews || []);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
        toast.error('Failed to load product');
      } finally {
        setIsLoading(false);
      }
    };

    if (productId) fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      const discountedPrice = product.discount_percentage
        ? Math.round(product.price * (1 - product.discount_percentage / 100) * 100) / 100
        : product.price;
      addItem({
        product_id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_percentage ? discountedPrice : undefined,
        image_url: product.primary_image_url ?? product.images?.[0]?.image_url,
        quantity,
      });
      toast.success(`Added ${quantity} to cart`);
      setQuantity(1);
    }
  };

  const handleAddReview = async () => {
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      toast.error('Please fill in all review fields');
      return;
    }

    setIsAddingReview(true);
    try {
      const res = await fetch(`/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating: reviewRating,
          title: reviewTitle,
          comment: reviewComment,
        }),
      });

      if (res.ok) {
        toast.success('Review added successfully!');
        setReviewTitle('');
        setReviewComment('');
        setReviewRating(5);
        // Refetch reviews
        const productRes = await fetch(`/api/products/${productId}`);
        const data = await productRes.json();
        if (data.success) setReviews(data.data.reviews || []);
      }
    } catch (error) {
      toast.error('Failed to add review');
    } finally {
      setIsAddingReview(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <Link href="/products">
              <Button>Back to Products</Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const discountedPrice = product.discount_percentage
    ? product.price * (1 - product.discount_percentage / 100)
    : product.price;

  const avgRating = product.average_rating || 0;
  const reviewCount = product.review_count || 0;

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/products" className="flex items-center gap-2 text-primary hover:underline mb-6">
          <ChevronLeft size={20} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="bg-muted rounded-lg overflow-hidden h-96 flex items-center justify-center">
              {product.primary_image_url ? (
                <Image
                  src={product.primary_image_url}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-muted-foreground">No image available</span>
              )}
            </div>
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`h-20 rounded border-2 overflow-hidden transition-colors ${
                      selectedImage === idx
                        ? 'border-primary'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt={`${product.name} - ${idx + 1}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground uppercase mb-2">
                {product.category_name}
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">{product.name}</h1>
              {product.brand && (
                <p className="text-muted-foreground">By {product.brand}</p>
              )}
            </div>

            {/* Rating */}
            {reviewCount > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={
                        i < Math.round(avgRating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-muted-foreground'
                      }
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {avgRating.toFixed(1)} ({reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div>
              {product.discount_percentage && product.discount_percentage > 0 ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-primary">
                    {formatPrice(discountedPrice)}
                  </span>
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-lg font-semibold text-destructive">
                    Save {product.discount_percentage}%
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-bold">{formatPrice(product.price)}</span>
              )}
            </div>

            {/* Stock Status */}
            <div>
              {product.stock_quantity > 0 ? (
                <p className="text-green-600 font-semibold">
                  ✓ In Stock ({product.stock_quantity} available)
                </p>
              ) : (
                <p className="text-destructive font-semibold">Out of Stock</p>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground">{product.description}</p>
              </div>
            )}

            {/* Specifications */}
            {product.specifications && product.specifications.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Specifications</h3>
                <div className="space-y-2">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">{spec.key}</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Label htmlFor="quantity">Quantity</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </Button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setQuantity(Math.min(product.stock_quantity, quantity + 1))
                      }
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className="w-full gap-2 h-12 text-base"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </Button>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <Heart size={20} />
                  Wishlist
                </Button>
                <Button variant="outline" className="flex-1 gap-2">
                  <Share2 size={20} />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {reviews.length > 0 ? (
                  reviews.map((review: any, idx) => (
                    <div key={idx} className="pb-6 border-b border-border last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{review.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                className={
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-muted-foreground'
                                }
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {review.comment}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        By {review.user_name} • {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    No reviews yet. Be the first to review this product!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Add Review Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Write a Review</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="rating">Rating</Label>
                  <Slider
                    min={1}
                    max={5}
                    step={1}
                    value={[reviewRating]}
                    onValueChange={(value) => setReviewRating(value[0])}
                    className="mt-2"
                  />
                  <p className="text-center mt-2 font-semibold">{reviewRating} stars</p>
                </div>

                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    placeholder="Review title"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="comment">Comment</Label>
                  <Textarea
                    id="comment"
                    placeholder="Share your experience..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="mt-2 min-h-24"
                  />
                </div>

                <Button
                  onClick={handleAddReview}
                  disabled={isAddingReview}
                  className="w-full"
                >
                  {isAddingReview ? 'Adding...' : 'Submit Review'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
