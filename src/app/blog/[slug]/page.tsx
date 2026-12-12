import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShopPage } from '@/components/shop-page';
import { blogDate, shopConfigured, shopRequest, type BlogPost } from '@/lib/shop-server';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!shopConfigured() || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) notFound();
  const [post] = await shopRequest<BlogPost[]>(`/rest/v1/chey_blog_posts?slug=eq.${slug}&limit=1`);
  if (!post?.published_at) notFound();

  return (
    <ShopPage title={post.title}>
      <article>
        <time dateTime={post.published_at}>{blogDate(post.published_at)}</time>
        <p className="serif text-xl whitespace-pre-wrap my-8">{post.body}</p>
      </article>
      <Link href="/blog" className="underline">All posts</Link>
    </ShopPage>
  );
}
