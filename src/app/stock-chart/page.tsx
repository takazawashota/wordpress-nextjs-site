'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// 株価データの型定義
interface StockData {
    time: string;
    price: number;
    volume: number;
}

interface StockInfo {
    symbol: string;
    name: string;
    color: string;
}

// 主要銘柄の定義
const stocks: StockInfo[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', color: '#2563eb' },
    { symbol: 'GOOGL', name: 'Google', color: '#dc2626' },
    { symbol: 'MSFT', name: 'Microsoft', color: '#16a34a' },
    { symbol: 'AMZN', name: 'Amazon', color: '#ea580c' },
    { symbol: 'TSLA', name: 'Tesla', color: '#9333ea' },
];

// モック株価データ生成（デモ用）
function generateMockStockData(basePrice: number, count: number = 30): StockData[] {
    const data: StockData[] = [];
    let currentPrice = basePrice;
    const now = new Date();

    for (let i = count - 1; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60000); // 1分ごと
        const change = (Math.random() - 0.5) * (basePrice * 0.02); // ±2%の変動
        currentPrice = Math.max(currentPrice + change, basePrice * 0.8);
        
        data.push({
            time: time.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
            price: Math.round(currentPrice * 100) / 100,
            volume: Math.floor(Math.random() * 10000000) + 1000000,
        });
    }

    return data;
}

// 銘柄ごとの初期価格
const initialPrices: Record<string, number> = {
    'AAPL': 175.50,
    'GOOGL': 140.25,
    'MSFT': 380.75,
    'AMZN': 145.80,
    'TSLA': 245.30,
};

export default function StockChartPage() {
    const [selectedStock, setSelectedStock] = useState<string>('AAPL');
    const [stockData, setStockData] = useState<Record<string, StockData[]>>({});
    const [isRealtime, setIsRealtime] = useState(true);
    const [chartType, setChartType] = useState<'line' | 'area'>('area');

    // 初期データの生成
    useEffect(() => {
        const initialData: Record<string, StockData[]> = {};
        stocks.forEach(stock => {
            initialData[stock.symbol] = generateMockStockData(initialPrices[stock.symbol]);
        });
        setStockData(initialData);
    }, []);

    // リアルタイム更新
    useEffect(() => {
        if (!isRealtime) return;

        const interval = setInterval(() => {
            setStockData(prevData => {
                const newData = { ...prevData };
                
                stocks.forEach(stock => {
                    if (newData[stock.symbol] && newData[stock.symbol].length > 0) {
                        const lastData = newData[stock.symbol][newData[stock.symbol].length - 1];
                        const now = new Date();
                        const change = (Math.random() - 0.5) * (initialPrices[stock.symbol] * 0.01);
                        const newPrice = Math.max(lastData.price + change, initialPrices[stock.symbol] * 0.8);

                        const newPoint: StockData = {
                            time: now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
                            price: Math.round(newPrice * 100) / 100,
                            volume: Math.floor(Math.random() * 10000000) + 1000000,
                        };

                        // 最新30件のみ保持
                        newData[stock.symbol] = [...newData[stock.symbol].slice(1), newPoint];
                    }
                });

                return newData;
            });
        }, 3000); // 3秒ごとに更新

        return () => clearInterval(interval);
    }, [isRealtime]);

    const currentData = stockData[selectedStock] || [];
    const currentStock = stocks.find(s => s.symbol === selectedStock);
    const latestPrice = currentData.length > 0 ? currentData[currentData.length - 1].price : 0;
    const priceChange = currentData.length > 1 
        ? currentData[currentData.length - 1].price - currentData[currentData.length - 2].price 
        : 0;
    const priceChangePercent = currentData.length > 1 
        ? (priceChange / currentData[currentData.length - 2].price) * 100 
        : 0;

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-[1080px] mx-auto px-4">
                {/* ヘッダー */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">株価チャート</h1>
                    <p className="text-gray-600">リアルタイムで株価の動きを確認できます（デモデータ）</p>
                </div>

                {/* コントロールパネル */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* 銘柄選択 */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                銘柄を選択
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                                {stocks.map(stock => (
                                    <button
                                        key={stock.symbol}
                                        onClick={() => setSelectedStock(stock.symbol)}
                                        className={`px-4 py-3 rounded-lg border-2 transition-all ${
                                            selectedStock === stock.symbol
                                                ? 'border-green-600 bg-green-50 text-green-800 font-semibold'
                                                : 'border-gray-200 hover:border-green-300 text-gray-700'
                                        }`}
                                    >
                                        <div className="text-sm font-bold">{stock.symbol}</div>
                                        <div className="text-xs text-gray-500">{stock.name}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 表示設定 */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                表示設定
                            </label>
                            <div className="space-y-2">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setIsRealtime(!isRealtime)}
                                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                                            isRealtime
                                                ? 'border-green-600 bg-green-600 text-white'
                                                : 'border-gray-300 text-gray-700 hover:border-green-300'
                                        }`}
                                    >
                                        {isRealtime ? '⏸ 停止' : '▶️ リアルタイム更新'}
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setChartType('area')}
                                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                                            chartType === 'area'
                                                ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                                                : 'border-gray-200 hover:border-blue-300 text-gray-700'
                                        }`}
                                    >
                                        エリアチャート
                                    </button>
                                    <button
                                        onClick={() => setChartType('line')}
                                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                                            chartType === 'line'
                                                ? 'border-blue-600 bg-blue-50 text-blue-800 font-semibold'
                                                : 'border-gray-200 hover:border-blue-300 text-gray-700'
                                        }`}
                                    >
                                        ラインチャート
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 現在の株価情報 */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {currentStock?.name} ({currentStock?.symbol})
                            </h2>
                            <div className="flex items-baseline gap-3 mt-2">
                                <span className="text-4xl font-bold text-gray-900">
                                    ${latestPrice.toFixed(2)}
                                </span>
                                <span className={`text-lg font-semibold ${
                                    priceChange >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}>
                                    {priceChange >= 0 ? '▲' : '▼'} ${Math.abs(priceChange).toFixed(2)} 
                                    ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
                                </span>
                            </div>
                        </div>
                        {isRealtime && (
                            <div className="flex items-center gap-2 text-green-600">
                                <div className="w-3 h-3 bg-green-600 rounded-full animate-pulse"></div>
                                <span className="text-sm font-medium">リアルタイム更新中</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* チャート */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">価格推移（直近30分）</h3>
                    <ResponsiveContainer width="100%" height={400}>
                        {chartType === 'area' ? (
                            <AreaChart data={currentData}>
                                <defs>
                                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={currentStock?.color} stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor={currentStock?.color} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="time" />
                                <YAxis domain={['auto', 'auto']} />
                                <Tooltip />
                                <Area 
                                    type="monotone" 
                                    dataKey="price" 
                                    stroke={currentStock?.color} 
                                    fillOpacity={1} 
                                    fill="url(#colorPrice)" 
                                />
                            </AreaChart>
                        ) : (
                            <LineChart data={currentData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="time" />
                                <YAxis domain={['auto', 'auto']} />
                                <Tooltip />
                                <Line 
                                    type="monotone" 
                                    dataKey="price" 
                                    stroke={currentStock?.color} 
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        )}
                    </ResponsiveContainer>
                </div>

                {/* 出来高チャート */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">出来高</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={currentData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="time" />
                            <YAxis />
                            <Tooltip />
                            <Area 
                                type="monotone" 
                                dataKey="volume" 
                                stroke="#6b7280" 
                                fill="#9ca3af" 
                                fillOpacity={0.6}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* 注意書き */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                        ⚠️ このページはデモ用のモックデータを使用しています。実際の株価データではありません。
                    </p>
                </div>
            </div>
        </div>
    );
}
