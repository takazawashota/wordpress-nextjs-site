import type { Metadata } from "next";
import Link from "next/link";
import { getSiteInfo, getMenuItems, getCategories } from "@/lib/wordpress";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMENOKI - IT技術情報メディア",
  description: "CMS・アプリ開発に特化したすぐに使える技術メディア",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // サイト情報とメニューを取得
  const siteInfo = await getSiteInfo();
  const menuItems = await getMenuItems();

  // メニューが空の場合は主要カテゴリーを使用
  let navItems = menuItems.filter(item => item.parent === 0).slice(0, 5);

  if (navItems.length === 0) {
    const categories = await getCategories();
    navItems = categories.slice(0, 3).map(cat => ({
      id: cat.id,
      title: { rendered: cat.name },
      url: `${siteInfo?.url || ''}/category/${cat.slug}`,
      parent: 0,
      menu_order: 0,
      status: 'publish',
      attr_title: '',
      description: '',
      type: 'taxonomy',
      type_label: 'Category',
      object: 'category',
      object_id: cat.id,
      target: '',
      classes: [],
      xfn: [],
      invalid: false,
      menus: 0,
    }));
  }

  return (
    <html lang="ja">
      <body className="antialiased min-h-screen flex flex-col bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-[1080px] mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="group flex items-center gap-3">
                <div className="text-2xl font-bold text-green-700 group-hover:text-green-800 transition-colors duration-200">
                  {siteInfo?.name || 'UMENOKI'}
                </div>
                {siteInfo?.description && (
                  <div className="hidden md:block text-xs text-gray-500 font-medium border-l pl-3 ml-1">
                    {siteInfo.description}
                  </div>
                )}
              </Link>
              <nav className="flex gap-1">
                <Link href="/" className="px-4 py-2 rounded-md hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors duration-200 font-medium">
                  ホーム
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.url.replace(siteInfo?.url || '', '')}
                    className="px-4 py-2 rounded-md hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors duration-200 font-medium"
                  >
                    {item.title.rendered}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        <footer className="bg-gray-900 text-white mt-20">
          <div className="max-w-[1080px] mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-green-500">UMENOKI</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  CMS・アプリ開発に特化した技術メディア。実践的な知識を提供します。
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-green-500">カテゴリー</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><Link href="/category/wordpress" className="hover:text-white transition-colors">WordPress</Link></li>
                  <li><Link href="/category/php" className="hover:text-white transition-colors">PHP</Link></li>
                  <li><Link href="/category/htmlcss" className="hover:text-white transition-colors">HTML・CSS</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-green-400">About</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  すぐに仕事で使える実践的なIT技術情報を発信しています。
                </p>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center">
              <p className="text-sm text-gray-500">
                © 2026 UMENOKI. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

