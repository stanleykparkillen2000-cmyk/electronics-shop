import { NextRequest, NextResponse } from 'next/server';
import { productService } from '@/services/product';
import { createClient } from '@/supabase/server';

export async function GET() {
  try {
    const categories = await productService.getCategories();
    return NextResponse.json({ success: true, data: categories });
  } catch (error) {
    console.error('Categories API error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const body = await request.json();
    const { data, error } = await supabase.from('categories').insert(body).select().single();
    if (error) throw error;
    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create category';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
