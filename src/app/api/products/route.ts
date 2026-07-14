import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';

type SortBy = 'newest' | 'price_low' | 'price_high' | 'rating';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const filters = {
      category_id: searchParams.get('category_id') || undefined,
      brand: searchParams.get('brand') || undefined,
      min_price: searchParams.get('min_price') ? parseFloat(searchParams.get('min_price')!) : undefined,
      max_price: searchParams.get('max_price') ? parseFloat(searchParams.get('max_price')!) : undefined,
      search: searchParams.get('search') || undefined,
      sort_by: (searchParams.get('sort_by') as SortBy) || 'newest',
      limit: searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 20,
      offset: searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : 0,
    };

    const products = await productService.getProducts(filters);

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error('Products API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
