import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await productService.getProductById(id);
    return NextResponse.json({ success: true, data: product });
  } catch {
    return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
  }
}
