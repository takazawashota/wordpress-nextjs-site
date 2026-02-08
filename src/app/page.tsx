import { getPosts, getCategories, getTags } from '@/lib/wordpress';
import { WPPost } from '@/types/wordpress';
import Link from 'next/link';
import Image from 'next/image';
import Pagination from '@/components/Pagination';

function PostCard({ post }: { post: WPPost }) {
  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
  const categories = post._embedded?.['wp:term']?.[0] || [];

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <Link href={`/post/${post.slug}`}>
        <div className="relative h-48 bg-gray-200">
          {featuredImage?.source_url ? (
            <Image
              src={featuredImage.source_url}
              alt={featuredImage.alt_text || post.title.rendered}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </Link>

      <div className="p-6">
        <div className="flex gap-2 mb-3">
          {categories.slice(0, 2).map((category: any) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded hover:bg-green-200"
            >
              {category.name}
            </Link>
          ))}
        </div>

        <Link href={`/post/${post.slug}`}>
          <h2
            className="text-xl font-bold mb-2 hover:text-green-700 line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </Link>

        <div
          className="text-gray-600 text-sm mb-4 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
        />

        <div className="text-xs text-gray-500">
          {new Date(post.date).toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          })}
        </div>
      </div>
    </article>
  );
}

async function Sidebar() {
  const categories = await getCategories();
  const tags = await getTags();

  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold mb-4 border-b pb-2">カテゴリー</h3>
        <ul className="space-y-2">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/category/${category.slug}`}
                className="flex justify-between items-center hover:text-green-700 transition-colors"
              >
                <span>{category.name}</span>
                <span className="text-sm text-gray-500">({category.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold mb-4 border-b pb-2">人気のタグ</h3>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 15).map((tag) => (
            <Link
              key={tag.id}
              href={`/tag/${tag.slug}`}
              className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-green-100 hover:text-green-800 transition-colors"
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-green-50 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold mb-3">このサイトについて</h3>
        <p className="text-sm text-gray-700">
          CMS・アプリ開発に特化したすぐに使える技術メディア。
          実際のプロジェクトで培った知識と経験を共有しています。
        </p>
      </div>
    </aside>
  );
}

interface HomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  // ローディング画面を確実に表示するための遅延
  const [postsData] = await Promise.all([
    getPosts(currentPage, 12),
    new Promise(resolve => setTimeout(resolve, 3000))
  ]);

  const { data: posts, totalPages } = postsData;

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-green-700 text-white py-16">
        <div className="max-w-[1080px] mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            UMENOKI
          </h1>
          <p className="text-xl md:text-2xl mb-2">
            CMS・アプリ開発に特化したすぐに使える技術メディア
          </p>
          <p className="text-lg opacity-90">
            すぐに仕事で使えるIT技術情報メディア
          </p>
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-green-700 pl-4">
              最新の技術記事
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {posts.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                記事が見つかりませんでした
              </div>
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              baseUrl="/"
            />
          </div>

          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
