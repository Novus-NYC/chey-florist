'use client';

import { useActionState } from 'react';
import { shopButton, shopInput } from '@/components/shop-page';
import type { BlogPost } from '@/lib/shop-server';
import { savePost } from './actions';

export function PostEditor({ post }: { post?: BlogPost }) {
  const [error, action, pending] = useActionState(savePost, '');
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="existingSlug" value={post?.slug ?? ''} />
      <label className="block">Title
        <input name="title" className={shopInput} required maxLength={160} defaultValue={post?.title} />
      </label>
      <label className="block">Post
        <textarea name="body" className={shopInput} required maxLength={20000} rows={9} defaultValue={post?.body} />
      </label>
      {error && <p role="alert" className="text-oxblood">{error}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" name="intent" value={post?.published_at ? 'update' : 'publish'}
          disabled={pending} className={shopButton}>{post?.published_at ? 'Update post' : 'Publish post'}</button>
        <button type="submit" name="intent" value={post?.published_at ? 'unpublish' : 'draft'}
          disabled={pending} className="underline">{post?.published_at ? 'Unpublish' : 'Save draft'}</button>
      </div>
    </form>
  );
}
