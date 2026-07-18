'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateProductSchema, type CreateProductInput } from '@/utils/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Category } from '@/types';

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm<CreateProductInput>({
    resolver: zodResolver(CreateProductSchema),
  });

  useEffect(() => {
    Promise.all([
      fetch('/api/categories').then((r) => r.json()),
      fetch(`/api/products/${id}`).then((r) => r.json()),
    ]).then(([catData, prodData]) => {
      if (catData.success) setCategories(catData.data);
      if (prodData.success) {
        const p = prodData.data;
        const existingImage = p.images?.[0]?.image_url ?? p.product_images?.[0]?.image_url ?? '';
        reset({
          name: p.name,
          description: p.description,
          brand: p.brand,
          category_id: p.category_id,
          price: p.price,
          discount_percentage: p.discount_percentage || 0,
          stock_quantity: p.stock_quantity,
          image_url: existingImage,
        });
      }
    }).catch(() => toast.error('Failed to load product data'));
  }, [id, reset]);

  const onSubmit = async (data: CreateProductInput) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        toast.success('Product updated');
        router.push('/admin/products');
      } else {
        toast.error(result.error || 'Failed to update');
      }
    } catch {
      toast.error('Failed to update product');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>
        <h1 className="text-3xl font-bold">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-lg p-6 space-y-4">
        <div className="space-y-2">
          <Label>Product Name *</Label>
          <Input {...register('name')} />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>Description *</Label>
          <Textarea className="min-h-24" {...register('description')} />
          {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Brand *</Label>
            <Input {...register('brand')} />
            {errors.brand && <p className="text-sm text-destructive">{errors.brand.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Category *</Label>
            <Select onValueChange={(v) => setValue('category_id', v)}>
              <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Price ($) *</Label>
            <Input type="number" step="0.01" {...register('price', { valueAsNumber: true })} />
            {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Discount (%)</Label>
            <Input type="number" min="0" max="100" {...register('discount_percentage', { valueAsNumber: true })} />
          </div>
          <div className="space-y-2">
            <Label>Stock *</Label>
            <Input type="number" min="0" {...register('stock_quantity', { valueAsNumber: true })} />
            {errors.stock_quantity && <p className="text-sm text-destructive">{errors.stock_quantity.message}</p>}
          </div>
        </div>
        <div className="space-y-2">
          <Label>Image URL</Label>
          <Input type="url" placeholder="https://..." {...register('image_url')} />
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </form>
    </div>
  );
}
