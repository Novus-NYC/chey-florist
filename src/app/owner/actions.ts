'use server';

import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireOwner, shopRequest, ShopRequestError } from '@/lib/shop-server';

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

export async function recordPurchase(_previous: { message: string; success: boolean }, form: FormData) {
  const { token } = await requireOwner();
  const field = (name: string) => String(form.get(name) ?? '').trim();
  const dollarsToCents = (value: string) => {
    if (!/^\d{1,6}(\.\d{1,2})?$/.test(value)) return NaN;
    return Math.round(Number(value) * 100);
  };
  const email = field('email');
  const reference = field('reference');
  const description = field('description');
  const date = field('date');
  const paid = dollarsToCents(field('paid'));
  const redeemed = dollarsToCents(field('rewards') || '0');
  if (!email || email.length > 254 || !reference || reference.length > 100 ||
      !description || description.length > 300 || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(paid) || !Number.isFinite(redeemed) || redeemed % 500 !== 0 ||
      paid + redeemed === 0 || paid > 10000000 || redeemed > 10000000) {
    return { success: false, message: 'Check the order details. Rewards must be applied in $5 increments.' };
  }

  try {
    await shopRequest('/rest/v1/rpc/chey_record_purchase', {
      token, method: 'POST',
      body: {
        buyer_email: email, order_reference: reference, order_description: description,
        net_paid: paid, reward_used: redeemed, order_date: date,
      },
    });
  } catch (error) {
    const messages: Record<string, string> = {
      CUSTOMER_NOT_FOUND: 'This email does not belong to a verified customer account.',
      INSUFFICIENT_REWARD: 'The customer does not have enough rewards for this discount.',
      REFERENCE_ALREADY_USED: 'That order reference is already in use.',
      FUTURE_PURCHASE_DATE: 'The purchase date must be today or earlier.',
    };
    const message = error instanceof ShopRequestError && error.code && Object.hasOwn(messages, error.code)
      ? messages[error.code] : 'The purchase could not be recorded. Check the details and try again.';
    return { success: false, message };
  }
  revalidatePath('/account');
  return { success: true, message: 'Purchase recorded.' };
}
