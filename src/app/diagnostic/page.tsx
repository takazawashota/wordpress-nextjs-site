'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// 質問データの型定義
interface Question {
    id: number;
    question: string;
    category: string;
    options: {
        text: string;
        scores: {
            [key: string]: number;
        };
    }[];
}

// 質問データ
const questions: Question[] = [
    {
        id: 1,
        question: '新しい技術を学ぶとき、どのような方法を好みますか？',
        category: '学習スタイル',
        options: [
            { text: '公式ドキュメントを読む', scores: { 理論派: 5, 実践派: 2, バランス派: 3 } },
            { text: 'まず手を動かして試す', scores: { 理論派: 2, 実践派: 5, バランス派: 3 } },
            { text: 'チュートリアルを見ながら学ぶ', scores: { 理論派: 3, 実践派: 3, バランス派: 5 } },
        ],
    },
    {
        id: 2,
        question: 'プロジェクトで最も重視することは？',
        category: '優先順位',
        options: [
            { text: 'コードの品質と保守性', scores: { 理論派: 5, 実践派: 2, バランス派: 4 } },
            { text: '素早く動くものを作る', scores: { 理論派: 2, 実践派: 5, バランス派: 3 } },
            { text: '品質と速度のバランス', scores: { 理論派: 3, 実践派: 3, バランス派: 5 } },
        ],
    },
    {
        id: 3,
        question: 'エラーが発生したとき、あなたはどうしますか？',
        category: '問題解決',
        options: [
            { text: 'エラーメッセージを詳しく分析する', scores: { 理論派: 5, 実践派: 2, バランス派: 4 } },
            { text: 'とりあえず色々試してみる', scores: { 理論派: 2, 実践派: 5, バランス派: 2 } },
            { text: '検索して似た事例を探す', scores: { 理論派: 3, 実践派: 4, バランス派: 5 } },
        ],
    },
    {
        id: 4,
        question: '新しいフレームワークを選ぶとき、何を重視しますか？',
        category: '技術選定',
        options: [
            { text: 'ドキュメントの充実度', scores: { 理論派: 5, 実践派: 2, バランス派: 4 } },
            { text: 'コミュニティの活発さ', scores: { 理論派: 3, 実践派: 4, バランス派: 5 } },
            { text: 'すぐに使えるテンプレートの有無', scores: { 理論派: 2, 実践派: 5, バランス派: 3 } },
        ],
    },
    {
        id: 5,
        question: 'コードレビューで重視する点は？',
        category: 'チーム開発',
        options: [
            { text: '設計パターンや原則への準拠', scores: { 理論派: 5, 実践派: 2, バランス派: 3 } },
            { text: '動作の正確性と効率', scores: { 理論派: 3, 実践派: 5, バランス派: 4 } },
            { text: '可読性とメンテナンス性', scores: { 理論派: 4, 実践派: 3, バランス派: 5 } },
        ],
    },
];

export default function DiagnosticPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (optionIndex: number) => {
        const newAnswers = [...answers, optionIndex];
        setAnswers(newAnswers);

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowResult(true);
        }
    };

    const calculateResults = () => {
        const scores: { [key: string]: number } = {
            理論派: 0,
            実践派: 0,
            バランス派: 0,
        };

        answers.forEach((answerIndex, questionIndex) => {
            const question = questions[questionIndex];
            const selectedOption = question.options[answerIndex];

            Object.entries(selectedOption.scores).forEach(([key, value]) => {
                scores[key] += value;
            });
        });

        return scores;
    };

    const getResultData = () => {
        const scores = calculateResults();
        return [
            { category: '理論派', value: scores['理論派'], fullMark: 25 },
            { category: '実践派', value: scores['実践派'], fullMark: 25 },
            { category: 'バランス派', value: scores['バランス派'], fullMark: 25 },
        ];
    };

    const getBarChartData = () => {
        const scores = calculateResults();
        return Object.entries(scores).map(([name, value]) => ({
            name,
            スコア: value,
        }));
    };

    const getMainType = () => {
        const scores = calculateResults();
        const maxScore = Math.max(...Object.values(scores));
        return Object.keys(scores).find(key => scores[key] === maxScore) || '';
    };

    const getTypeDescription = (type: string) => {
        const descriptions: { [key: string]: { title: string; description: string; strengths: string[]; recommendations: string[] } } = {
            理論派: {
                title: '理論派エンジニア',
                description: 'あなたは体系的な学習を好み、深い理解を重視するタイプです。ドキュメントを丁寧に読み、設計原則に基づいた堅牢なコードを書くことを得意としています。',
                strengths: ['深い技術理解', '保守性の高いコード', '体系的な問題解決'],
                recommendations: ['実践の機会を増やす', '小さく始めてイテレーションする', 'MVP思考を取り入れる'],
            },
            実践派: {
                title: '実践派エンジニア',
                description: 'あなたは手を動かしながら学ぶことを好み、素早く成果を出すことを重視するタイプです。トライアンドエラーを恐れず、積極的にチャレンジします。',
                strengths: ['高い行動力', '素早いプロトタイピング', '柔軟な対応力'],
                recommendations: ['設計に時間を取る', 'リファクタリングの習慣化', 'ドキュメント作成を意識する'],
            },
            バランス派: {
                title: 'バランス派エンジニア',
                description: 'あなたは理論と実践のバランスを取ることができるタイプです。状況に応じて適切なアプローチを選択し、チーム開発に貢献できる柔軟性を持っています。',
                strengths: ['柔軟な思考', 'チームとの協調性', '状況判断力'],
                recommendations: ['自分の強みをさらに伸ばす', '専門性を深める', 'リーダーシップを発揮する'],
            },
        };

        return descriptions[type] || descriptions['バランス派'];
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setAnswers([]);
        setShowResult(false);
    };

    if (showResult) {
        const mainType = getMainType();
        const typeInfo = getTypeDescription(mainType);
        const radarData = getResultData();
        const barData = getBarChartData();

        return (
            <div className="bg-gray-50 min-h-screen py-12">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="mb-6">
                        <Link href="/" className="text-green-700 hover:text-green-800 flex items-center gap-2">
                            ← ホームに戻る
                        </Link>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <h1 className="text-3xl font-bold text-center mb-8 text-green-700">診断結果</h1>

                        <div className="mb-8 p-6 bg-green-50 rounded-lg">
                            <h2 className="text-2xl font-bold mb-3 text-green-800">{typeInfo.title}</h2>
                            <p className="text-gray-700 leading-relaxed">{typeInfo.description}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div>
                                <h3 className="text-xl font-bold mb-4 text-gray-800">あなたの特性（レーダーチャート）</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <RadarChart data={radarData}>
                                        <PolarGrid />
                                        <PolarAngleAxis dataKey="category" />
                                        <PolarRadiusAxis angle={90} domain={[0, 25]} />
                                        <Radar name="スコア" dataKey="value" stroke="#16a34a" fill="#16a34a" fillOpacity={0.6} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-4 text-gray-800">スコア詳細</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={barData}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="スコア" fill="#16a34a" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="p-6 bg-blue-50 rounded-lg">
                                <h3 className="text-lg font-bold mb-3 text-blue-800">あなたの強み</h3>
                                <ul className="space-y-2">
                                    {typeInfo.strengths.map((strength, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-blue-600 mr-2">✓</span>
                                            <span className="text-gray-700">{strength}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-6 bg-amber-50 rounded-lg">
                                <h3 className="text-lg font-bold mb-3 text-amber-800">おすすめのアクション</h3>
                                <ul className="space-y-2">
                                    {typeInfo.recommendations.map((rec, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-amber-600 mr-2">→</span>
                                            <span className="text-gray-700">{rec}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={resetQuiz}
                                className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition-colors font-medium"
                            >
                                もう一度診断する
                            </button>
                            <Link
                                href="/"
                                className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                            >
                                ホームに戻る
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-2xl mx-auto px-4">
                <div className="mb-6">
                    <Link href="/" className="text-green-700 hover:text-green-800 flex items-center gap-2">
                        ← ホームに戻る
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-8">
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-600">
                                質問 {currentQuestion + 1} / {questions.length}
                            </span>
                            <span className="text-sm font-medium text-green-700">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-green-700 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>

                    <div className="mb-2">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full mb-4">
                            {question.category}
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mb-8 text-gray-800">{question.question}</h2>

                    <div className="space-y-4">
                        {question.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswer(index)}
                                className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-200"
                            >
                                <span className="text-gray-800">{option.text}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
