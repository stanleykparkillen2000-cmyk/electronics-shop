import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/supabase/server';
import { createAdminClient } from '@/supabase/admin';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const admin = createAdminClient();
    const { id } = await params;
    const body = await request.json();
    const { image_url, ...productData } = body;
    const { data, error } = await admin.from('products').update(productData).eq('id', id).select().single();
    if (error) throw error;

    if (image_url !== undefined) {
      const { data: existing } = await admin.from('product_images').select('id').eq('product_id', id).eq('is_primary', true).single();
      if (existing) {
        await admin.from('product_images').update({ image_url }).eq('id', existing.id);
      } else if (image_url) {
        await admin.from('product_images').insert({ product_id: id, image_url, is_primary: true, order: 0 });
      }
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update product';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const admin = createAdminClient();
    const { id } = await params;
    const { error } = await admin.from('products').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete product';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
