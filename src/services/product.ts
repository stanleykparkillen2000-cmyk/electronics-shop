import { createClient } from '@/supabase/server';
import type { Product, Category, Review } from '@/types';

export const productService = {
  async getProducts(filters?: {
    category_id?: string;
    brand?: string;
    min_price?: number;
    max_price?: number;
    search?: string;
    sort_by?: 'newest' | 'price_low' | 'price_high' | 'rating';
    limit?: number;
    offset?: number;
  }) {
    const client = await createClient();

    let query = client.from('products').select('*, product_images(image_url, is_primary)');


    if (filters?.category_id) {
      query = query.eq('category_id', filters.category_id);
    }

    if (filters?.brand) {
      query = query.eq('brand', filters.brand);
    }

    if (filters?.min_price !== undefined) {
      query = query.gte('price', filters.min_price);
    }

    if (filters?.max_price !== undefined) {
      query = query.lte('price', filters.max_price);
    }

    if (filters?.search) {
      query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
    }

    // Sorting
    if (filters?.sort_by === 'price_low') {
      query = query.order('price', { ascending: true });
    } else if (filters?.sort_by === 'price_high') {
      query = query.order('price', { ascending: false });
    } else if (filters?.sort_by === 'rating') {
      query = query.order('rating', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const limit = filters?.limit || 20;
    const offset = filters?.offset || 0;
    query = query.range(offset, offset + limit - 1);

    const { data, error } = await query;

    if (error) throw error;
    return data as Product[];
  },

  async getProductById(id: string) {
    const client = await createClient();

    const { data: product, error: productError } = await client
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (productError) throw productError;

    // Get images
    const { data: images } = await client
      .from('product_images')
      .select('*')
      .eq('product_id', id)
      .order('order', { ascending: true });

    // Get reviews
    const { data: reviews } = await client
      .from('reviews')
      .select('*')
      .eq('product_id', id)
      .order('created_at', { ascending: false });

    return {
      ...(product as Product),
      images: images || [],
      reviews: reviews || [],
    };
  },

  async getCategories() {
    const client = await createClient();

    const { data, error } = await client.from('categories').select('*');

    if (error) throw error;
    return data as Category[];
  },

  async getCategoryById(id: string) {
    const client = await createClient();

    const { data, error } = await client.from('categories').select('*').eq('id', id).single();

    if (error) throw error;
    return data as Category;
  },

  async searchProducts(query: string) {
    return this.getProducts({ search: query, limit: 10 });
  },

  async getProductReviews(productId: string) {
    const client = await createClient();

    const { data, error } = await client
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Review[];
  },

  async addProductReview(
    productId: string,
    review: {
      rating: number;
      title: string;
      comment: string;
    }
  ) {
    const client = await createClient();
    const {
      data: { user },
    } = await client.auth.getUser();

    if (!user) throw new Error('Not authenticated');

    const { data, error } = await client.from('reviews').insert({
      product_id: productId,
      user_id: user.id,
      user_name: user.email,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
    });

    if (error) throw error;
    return data;
  },
};
