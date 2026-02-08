// WordPress REST API型定義

export interface WPPost {
    id: number;
    date: string;
    date_gmt: string;
    guid: {
        rendered: string;
    };
    modified: string;
    modified_gmt: string;
    slug: string;
    status: string;
    type: string;
    link: string;
    title: {
        rendered: string;
    };
    content: {
        rendered: string;
        protected: boolean;
    };
    excerpt: {
        rendered: string;
        protected: boolean;
    };
    author: number;
    featured_media: number;
    comment_status: string;
    ping_status: string;
    sticky: boolean;
    template: string;
    format: string;
    meta: any;
    categories: number[];
    tags: number[];
    _embedded?: {
        author?: WPUser[];
        'wp:featuredmedia'?: WPMedia[];
        'wp:term'?: WPCategory[][];
    };
}

export interface WPCategory {
    id: number;
    count: number;
    description: string;
    link: string;
    name: string;
    slug: string;
    taxonomy: string;
    parent: number;
}

export interface WPMedia {
    id: number;
    date: string;
    slug: string;
    type: string;
    link: string;
    title: {
        rendered: string;
    };
    author: number;
    caption: {
        rendered: string;
    };
    alt_text: string;
    media_type: string;
    mime_type: string;
    media_details: {
        width: number;
        height: number;
        file: string;
        sizes: {
            [key: string]: {
                file: string;
                width: number;
                height: number;
                mime_type: string;
                source_url: string;
            };
        };
    };
    source_url: string;
}

export interface WPUser {
    id: number;
    name: string;
    url: string;
    description: string;
    link: string;
    slug: string;
    avatar_urls: {
        [key: string]: string;
    };
}

export interface WPApiResponse<T> {
    data: T[];
    total: number;
    totalPages: number;
}

// タグ
export interface WPTag {
    id: number;
    count: number;
    description: string;
    link: string;
    name: string;
    slug: string;
    taxonomy: string;
}

// メニュー
export interface WPMenu {
    id: number;
    name: string;
    slug: string;
    description: string;
    count: number;
    locations: string[];
}

// メニューアイテム
export interface WPMenuItem {
    id: number;
    title: {
        rendered: string;
    };
    status: string;
    url: string;
    attr_title: string;
    description: string;
    type: string;
    type_label: string;
    object: string;
    object_id: number;
    parent: number;
    menu_order: number;
    target: string;
    classes: string[];
    xfn: string[];
    invalid: boolean;
    menus: number;
}

// ページ(固定ページ)
export interface WPPage {
    id: number;
    date: string;
    date_gmt: string;
    guid: {
        rendered: string;
    };
    modified: string;
    modified_gmt: string;
    slug: string;
    status: string;
    type: string;
    link: string;
    title: {
        rendered: string;
    };
    content: {
        rendered: string;
        protected: boolean;
    };
    excerpt: {
        rendered: string;
        protected: boolean;
    };
    author: number;
    featured_media: number;
    parent: number;
    menu_order: number;
    template: string;
    _embedded?: {
        author?: WPUser[];
        'wp:featuredmedia'?: WPMedia[];
    };
}

// サイト設定
export interface WPSiteInfo {
    name: string;
    description: string;
    url: string;
    home: string;
    gmt_offset: number;
    timezone_string: string;
}
