export default function Loading() {
    return (
        <div className="bg-gray-50 min-h-screen">
            <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-700/50 to-transparent animate-pulse"></div>
                <div className="max-w-[1080px] mx-auto px-4 relative">
                    <div className="h-10 bg-white/20 rounded w-1/3 mb-4 animate-shimmer bg-gradient-to-r from-white/20 via-white/30 to-white/20 bg-[length:200%_100%]"></div>
                    <div className="h-6 bg-white/20 rounded w-1/4 animate-shimmer bg-gradient-to-r from-white/20 via-white/30 to-white/20 bg-[length:200%_100%]"></div>
                </div>
            </section>

            <div className="max-w-[1080px] mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: `${i * 0.1}s` }}></div>
                                    <div className="p-6">
                                        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded mb-2 animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: `${i * 0.1}s` }}></div>
                                        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded w-3/4 animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: `${i * 0.1 + 0.05}s` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="h-6 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded mb-4 w-1/2 animate-shimmer bg-[length:200%_100%]"></div>
                            <div className="space-y-3">
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.1s' }}></div>
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
