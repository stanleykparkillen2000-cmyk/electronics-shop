import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';

export async function GET(request: NextRequest) {
  try {
    const categories = await productService.getCategories();

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Categories API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
