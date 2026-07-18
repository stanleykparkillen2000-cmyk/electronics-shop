import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const reviews = await productService.getProductReviews(id);
    return NextResponse.json({ success: true, data: reviews });
  } catch {
    return NextResponse.json({ success: false, error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const review = await productService.addProductReview(id, body);
    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to add review';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
