import { getPost, getCategories, getTags } from '@/lib/wordpress';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumbs from '@/components/Breadcrumbs';

interface PostPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) {
        notFound();
    }

    const categories = await getCategories();
    const tags = await getTags();
    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
    const postCategories = post._embedded?.['wp:term']?.[0] || [];
    const postTags = post._embedded?.['wp:term']?.[1] || [];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-[1080px] mx-auto px-4 py-8">
                <Breadcrumbs items={[
                    ...(postCategories[0] ? [{
                        label: postCategories[0].name,
                        href: `/category/${postCategories[0].slug}`
                    }] : []),
                    { label: post.title.rendered.replace(/<[^>]*>/g, '') }
                ]} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                    {/* メイン記事コンテンツ */}
                    <article className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            {/* アイキャッチ画像 */}
                            {featuredImage?.source_url && (
                                <div className="relative h-96 bg-gray-200">
                                    <Image
                                        src={featuredImage.source_url}
                                        alt={featuredImage.alt_text || post.title.rendered}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            )}

                            <div className="p-8">
                                {/* カテゴリー */}
                                <div className="flex gap-2 mb-4">
                                    {postCategories.map((category: any) => (
                                        <Link
                                            key={category.id}
                                            href={`/category/${category.slug}`}
                                            className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded hover:bg-green-200"
                                        >
                                            {category.name}
                                        </Link>
                                    ))}
                                </div>

                                {/* タイトル */}
                                <h1
                                    className="text-3xl md:text-4xl font-bold mb-4"
                                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                                />

                                {/* 日付 */}
                                <div className="text-sm text-gray-500 mb-8 border-b pb-4">
                                    投稿日: {new Date(post.date).toLocaleDateString('ja-JP', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </div>

                                {/* 本文 */}
                                <div
                                    className="wp-post-content"
                                    dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                                />

                                {/* タグ */}
                                {postTags.length > 0 && (
                                    <div className="mt-8 pt-6 border-t">
                                        <h3 className="text-sm font-bold text-gray-600 mb-3">タグ</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {postTags.map((tag: any) => (
                                                <Link
                                                    key={tag.id}
                                                    href={`/tag/${tag.slug}`}
                                                    className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-green-100 hover:text-green-800 transition-colors"
                                                >
                                                    #{tag.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* 前後の記事ナビゲーション */}
                        <div className="mt-8 flex justify-between">
                            <Link
                                href="/"
                                className="bg-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow text-green-700"
                            >
                                ← 記事一覧に戻る
                            </Link>
                        </div>
                    </article>

                    {/* サイドバー */}
                    <aside className="lg:col-span-1 space-y-6">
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
