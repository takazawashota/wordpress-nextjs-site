import { WPPost, WPCategory, WPApiResponse, WPTag, WPMenu, WPMenuItem, WPPage, WPSiteInfo } from '@/types/wordpress';

const WP_API_URL = 'https://ume-noki.com/wp-json/wp/v2';
const WP_ROOT_URL = 'https://ume-noki.com/wp-json';

// 投稿一覧を取得
export async function getPosts(
    page: number = 1,
    perPage: number = 10,
    categoryId?: number
): Promise<WPApiResponse<WPPost>> {
    const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
        _embed: 'true', // 作者、アイキャッチ画像、カテゴリー情報を含める
    });

    if (categoryId) {
        params.append('categories', categoryId.toString());
    }

    const url = `${WP_API_URL}/posts?${params.toString()}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 60 }, // 60秒ごとに再検証
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch posts: ${response.statusText}`);
        }

        const data: WPPost[] = await response.json();
        const total = parseInt(response.headers.get('X-WP-Total') || '0');
        const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0');

        return {
            data,
            total,
            totalPages,
        };
    } catch (error) {
        console.error('Error fetching posts:', error);
        return {
            data: [],
            total: 0,
            totalPages: 0,
        };
    }
}

// 特定の投稿を取得
export async function getPost(slug: string): Promise<WPPost | null> {
    const url = `${WP_API_URL}/posts?slug=${slug}&_embed=true`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 60 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch post: ${response.statusText}`);
        }

        const data: WPPost[] = await response.json();
        return data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error('Error fetching post:', error);
        return null;
    }
}

// カテゴリー一覧を取得
export async function getCategories(): Promise<WPCategory[]> {
    const url = `${WP_API_URL}/categories?per_page=100&orderby=count&order=desc`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 }, // 1時間ごとに再検証
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        const data: WPCategory[] = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

// 特定のカテゴリーを取得
export async function getCategory(slug: string): Promise<WPCategory | null> {
    const url = `${WP_API_URL}/categories?slug=${slug}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch category: ${response.statusText}`);
        }

        const data: WPCategory[] = await response.json();
        return data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error('Error fetching category:', error);
        return null;
    }
}

// HTML文字列をデコード
export function decodeHtmlEntities(text: string): string {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
}

// 日付をフォーマット
export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
}

// サイト情報を取得
export async function getSiteInfo(): Promise<WPSiteInfo | null> {
    const url = WP_ROOT_URL;

    try {
        const response = await fetch(url, {
            next: { revalidate: 86400 }, // 24時間ごとに再検証
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch site info: ${response.statusText}`);
        }

        const data: WPSiteInfo = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching site info:', error);
        return null;
    }
}

// タグ一覧を取得
export async function getTags(): Promise<WPTag[]> {
    const url = `${WP_API_URL}/tags?per_page=100&orderby=count&order=desc`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch tags: ${response.statusText}`);
        }

        const data: WPTag[] = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching tags:', error);
        return [];
    }
}

// 特定のタグを取得
export async function getTag(slug: string): Promise<WPTag | null> {
    const url = `${WP_API_URL}/tags?slug=${slug}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch tag: ${response.statusText}`);
        }

        const data: WPTag[] = await response.json();
        return data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error('Error fetching tag:', error);
        return null;
    }
}

// メニュー一覧を取得
export async function getMenus(): Promise<WPMenu[]> {
    const url = `${WP_API_URL}/menus?per_page=100`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch menus: ${response.statusText}`);
        }

        const data: WPMenu[] = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching menus:', error);
        return [];
    }
}

// メニューアイテムを取得
export async function getMenuItems(menuId?: number): Promise<WPMenuItem[]> {
    const params = new URLSearchParams({
        per_page: '100',
        order: 'asc',
        orderby: 'menu_order',
    });

    if (menuId) {
        params.append('menus', menuId.toString());
    }

    const url = `${WP_API_URL}/menu-items?${params.toString()}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            // メニューAPIが利用できない場合は空配列を返す
            console.warn('Menu items API not available:', response.statusText);
            return [];
        }

        const data: WPMenuItem[] = await response.json();
        return data;
    } catch (error) {
        console.warn('Error fetching menu items:', error);
        return [];
    }
}

// 固定ページを取得
export async function getPage(slug: string): Promise<WPPage | null> {
    const url = `${WP_API_URL}/pages?slug=${slug}&_embed=true`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch page: ${response.statusText}`);
        }

        const data: WPPage[] = await response.json();
        return data.length > 0 ? data[0] : null;
    } catch (error) {
        console.error('Error fetching page:', error);
        return null;
    }
}

// タグでフィルタした投稿を取得
export async function getPostsByTag(
    page: number = 1,
    perPage: number = 10,
    tagId: number
): Promise<WPApiResponse<WPPost>> {
    const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
        tags: tagId.toString(),
        _embed: 'true',
    });

    const url = `${WP_API_URL}/posts?${params.toString()}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 60 },
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch posts by tag: ${response.statusText}`);
        }

        const data: WPPost[] = await response.json();
        const total = parseInt(response.headers.get('X-WP-Total') || '0');
        const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0');

        return {
            data,
            total,
            totalPages,
        };
    } catch (error) {
        console.error('Error fetching posts by tag:', error);
        return {
            data: [],
            total: 0,
            totalPages: 0,
        };
    }
}
