'use server';

import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireOwner, shopRequest } from '@/lib/shop-server';

export async function savePost(_previous: string, form: FormData) {
  const { token } = await requireOwner();
  const title = String(form.get('title') ?? '').trim();
  const body = String(form.get('body') ?? '').trim();
  const existingSlug = String(form.get('existingSlug') ?? '');
  if (!title || title.length > 160 || !body || body.length > 20000) return 'Enter a title and post within the character limits.';
  if (existingSlug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(existingSlug)) return 'Invalid post.';

  const stem = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 85).replace(/^-|-$/g, '') || 'post';
  const slug = existingSlug || `${stem}-${randomUUID().slice(0, 8)}`;
  const intent = form.get('intent');
  const updatedAt = new Date().toISOString();

  try {
    const updated = await shopRequest<{ slug: string }[]>(
      existingSlug ? `/rest/v1/chey_blog_posts?slug=eq.${slug}` : '/rest/v1/chey_blog_posts',
      {
        method: existingSlug ? 'PATCH' : 'POST', token, prefer: 'return=representation',
        body: {
          slug, title, body, updated_at: updatedAt,
          ...(intent === 'publish' ? { published_at: updatedAt } : {}),
          ...(intent === 'unpublish' ? { published_at: null } : {}),
        },
      },
    );
    if (!updated.length) return 'This post could not be found.';
  } catch {
    return 'The post could not be saved. Please try again.';
  }
  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  redirect(`/owner?post=${slug}&saved=1#post-editor`);
}
