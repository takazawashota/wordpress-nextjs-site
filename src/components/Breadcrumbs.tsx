import Link from 'next/link';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    isDark?: boolean;
}

export default function Breadcrumbs({ items, isDark = false }: BreadcrumbsProps) {
    const linkClass = isDark
        ? "text-white/80 hover:text-white transition-colors"
        : "text-gray-500 hover:text-green-700 transition-colors";
    const separatorClass = isDark ? "text-white/60" : "text-gray-400";
    const currentClass = isDark ? "text-white font-medium" : "text-gray-900 font-medium";

    return (
        <nav className="flex items-center space-x-2 text-sm mb-6">
            <Link href="/" className={linkClass}>
                ホーム
            </Link>
            {items.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                    <svg className={`w-4 h-4 ${separatorClass}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {item.href ? (
                        <Link href={item.href} className={linkClass}>
                            {item.label}
                        </Link>
                    ) : (
                        <span className={currentClass}>{item.label}</span>
                    )}
                </div>
            ))}
        </nav>
    );
}
