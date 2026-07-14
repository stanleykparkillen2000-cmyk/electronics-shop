import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = await productService.getProductById(params.id);

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Product detail API error:', error);
    return NextResponse.json(
      { success: false, error: 'Product not found' },
      { status: 404 }
    );
  }
}
