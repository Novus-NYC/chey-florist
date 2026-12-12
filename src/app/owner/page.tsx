import Link from 'next/link';
import { ShopPage } from '@/components/shop-page';
import { blogDate, requireOwner, shopRequest, type BlogPost } from '@/lib/shop-server';
import { PurchaseForm } from './purchase-form';
import { PostEditor } from './post-editor';

type Customer = { id: string; email: string; created_at: string };

export const metadata = { title: 'Owner dashboard | Chey Florist', robots: { index: false } };

export default async function OwnerPage({ searchParams }: {
  searchParams: Promise<{ post?: string; saved?: string; page?: string }>;
}) {
  const { token } = await requireOwner();
  const query = await searchParams;
  const page = /^\d{1,6}$/.test(query.page ?? '') ? Math.min(Number(query.page), 100000) : 0;
  const selected = typeof query.post === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(query.post)
    ? query.post : null;
  const [posts, customers, selectedPosts] = await Promise.all([
    shopRequest<Pick<BlogPost, 'slug' | 'title' | 'published_at'>[]>(
      '/rest/v1/chey_blog_posts?select=slug,title,published_at&order=updated_at.desc', { token },
    ),
    shopRequest<Customer[]>('/rest/v1/rpc/chey_customers', {
      token, method: 'POST', body: { page_number: page },
    }),
    selected ? shopRequest<BlogPost[]>(`/rest/v1/chey_blog_posts?slug=eq.${selected}&limit=1`, { token }) : [],
  ]);
  const post = selectedPosts[0];

  return (
    <ShopPage title="Owner dashboard">
      <nav aria-label="Dashboard" className="flex gap-5 mb-10">
        <Link href="/account" className="underline">Account</Link>
        <a href="#post-editor" className="underline">Blog editor</a>
        <a href="#customers" className="underline">Customers</a>
        <a href="#record-purchase" className="underline">Record purchase</a>
      </nav>
      <section id="post-editor" className="scroll-mt-24 border-t border-ink/15 pt-7 mb-12">
        <h2 className="display text-4xl mb-4">{post ? 'Edit post' : 'New blog post'}</h2>
        {query.saved === '1' && <p role="status" className="mb-4">Post saved.</p>}
        {post && <Link href="/owner#post-editor" className="underline inline-block mb-4">Write a new post</Link>}
        <PostEditor key={post?.slug ?? 'new'} post={post} />
        {posts.length > 0 && (
          <>
            <h3 className="display text-2xl mt-8 mb-3">Posts</h3>
            <ul className="space-y-2">
              {posts.map((entry) => (
                <li key={entry.slug}>
                  <Link href={`/owner?post=${entry.slug}#post-editor`} className="underline">{entry.title}</Link>
                  <span className="ml-3 text-ink/70">{entry.published_at ? 'Published' : 'Draft'}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <section id="customers" className="scroll-mt-24 border-t border-ink/15 pt-7">
        <h2 className="display text-4xl mb-4">Customers</h2>
        {customers.length > 0 ? (
          <table className="w-full table-fixed text-left">
            <thead><tr><th scope="col" className="py-2">Email</th><th scope="col">Joined</th></tr></thead>
            <tbody>{customers.slice(0, 50).map((customer) => (
              <tr key={customer.id} className="border-t border-ink/15">
                <td className="py-3 pr-4 break-all">{customer.email}</td>
                <td>{blogDate(customer.created_at)}</td>
              </tr>
            ))}</tbody>
          </table>
        ) : <p>No customers on this page.</p>}
        <div className="mt-5 flex gap-5">
          {page > 0 && <Link href={`/owner?page=${page - 1}#customers`} className="underline">Previous page</Link>}
          {customers.length > 50 && <Link href={`/owner?page=${page + 1}#customers`} className="underline">Next page</Link>}
        </div>
      </section>
      <section id="record-purchase" className="scroll-mt-24 border-t border-ink/15 pt-7 mt-12">
        <h2 className="display text-4xl mb-4">Record a purchase</h2>
        <PurchaseForm />
      </section>
    </ShopPage>
  );
}
