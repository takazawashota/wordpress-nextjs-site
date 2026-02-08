import { getPosts, getCategory, getCategories } from '@/lib/wordpress';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { WPPost } from '@/types/wordpress';
import Pagination from '@/components/Pagination';
import Breadcrumbs from '@/components/Breadcrumbs';

interface CategoryPageProps {
    params: Promise<{
        slug: string;
    }>;
    searchParams: Promise<{ page?: string }>;
}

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

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params;
    const { page } = await searchParams;
    const currentPage = Number(page) || 1;

    const category = await getCategory(slug);

    if (!category) {
        notFound();
    }

    const { data: posts, totalPages } = await getPosts(currentPage, 12, category.id);
    const allCategories = await getCategories();

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* カテゴリーヘッダー */}
            <section className="bg-green-700 text-white py-12">
                <div className="max-w-[1080px] mx-auto px-4">
                    <Breadcrumbs
                        items={[
                            { label: 'カテゴリー', href: '/' },
                            { label: category.name }
                        ]}
                        isDark
                    />
                    <h1 className="text-3xl md:text-4xl font-bold mb-2 mt-4">{category.name}</h1>
                    <p className="text-lg opacity-90">
                        {category.count}件の記事
                    </p>
                    {category.description && (
                        <p className="mt-2 opacity-80">{category.description}</p>
                    )}
                </div>
            </section>

            {/* メインコンテンツ */}
            <div className="max-w-[1080px] mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 記事一覧 */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {posts.map((post) => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>

                        {posts.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-lg shadow-md">
                                <p className="text-gray-500">このカテゴリーにはまだ記事がありません</p>
                            </div>
                        )}

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            baseUrl={`/category/${slug}`}
                        />
                    </div>

                    {/* サイドバー */}
                    <aside className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-bold mb-4 border-b pb-2">カテゴリー</h3>
                            <ul className="space-y-2">
                                {allCategories.map((cat) => (
                                    <li key={cat.id}>
                                        <Link
                                            href={`/category/${cat.slug}`}
                                            className={`flex justify-between items-center transition-colors ${cat.id === category.id ? 'text-green-700 font-bold' : 'hover:text-green-700'
                                                }`}
                                        >
                                            <span>{cat.name}</span>
                                            <span className="text-sm text-gray-500">({cat.count})</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-green-50 rounded-lg shadow-md p-6">
                            <h3 className="text-lg font-bold mb-3">このサイトについて</h3>
                            <p className="text-sm text-gray-700">
                                CMS・アプリ開発に特化したすぐに使える技術メディア。
                                実際のプロジェクトで培った知識と経験を共有しています。
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
