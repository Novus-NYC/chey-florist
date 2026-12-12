import Link from 'next/link';
import { ShopPage } from '@/components/shop-page';
import { blogDate, shopConfigured, shopRequest, type BlogPost } from '@/lib/shop-server';

export const metadata = { title: 'Blog | Chey Florist' };

export default async function BlogPage() {
  const posts = shopConfigured()
    ? await shopRequest<Pick<BlogPost, 'slug' | 'title' | 'published_at'>[]>(
      '/rest/v1/chey_blog_posts?select=slug,title,published_at&order=published_at.desc',
    )
    : [];

  return (
    <ShopPage title="Chey Florist blog">
      {!posts.length ? <p className="serif text-xl">Check back for our first post.</p> : (
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {posts.map((post) => (
            <li key={post.slug} className="py-5">
              <Link href={`/blog/${post.slug}`} className="display text-3xl link-edit">{post.title}</Link>
              {post.published_at && <time className="block mt-2" dateTime={post.published_at}>{blogDate(post.published_at)}</time>}
            </li>
          ))}
        </ul>
      )}
    </ShopPage>
  );
}
