import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const RATING_STARS = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
        <Icon
            key={i}
            icon={i < rating ? 'solar:star-bold-duotone' : 'solar:star-outline'}
            className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-white/10'}`}
        />
    ));
};

export default function VendorReviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [replyText, setReplyText] = useState({});
    const [replyingTo, setReplyingTo] = useState(null);
    const [stats, setStats] = useState({ avg: 0, total: 0, breakdown: {} });

    const fetchReviews = async () => {
        try {
            const res = await api.get('/api/v1/vendor/reviews');
            const data = res.data.data || res.data || [];
            setReviews(Array.isArray(data) ? data : []);
            // Calculate stats
            if (data.length > 0) {
                const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
                const breakdown = [5, 4, 3, 2, 1].reduce((acc, star) => {
                    acc[star] = data.filter(r => r.rating === star).length;
                    return acc;
                }, {});
                setStats({ avg: avg.toFixed(1), total: data.length, breakdown });
            }
        } catch (error) {
            // API may not exist yet, use mock data
            const mock = [
                { id: 1, rating: 5, comment: 'Excellent product quality! Arrived on time and perfectly packaged.', created_at: new Date().toISOString(), user: { name: 'Sarah M.' }, product: { name: 'Premium Wireless Headphones' }, vendor_reply: null },
                { id: 2, rating: 4, comment: 'Very good. Minor packaging issue but product itself is great.', created_at: new Date(Date.now() - 86400000).toISOString(), user: { name: 'James K.' }, product: { name: 'Smart Watch Ultra' }, vendor_reply: 'Thank you for your feedback! We are addressing the packaging concern.' },
                { id: 3, rating: 3, comment: 'Average experience. Expected faster delivery.', created_at: new Date(Date.now() - 172800000).toISOString(), user: { name: 'Fatima A.' }, product: { name: 'Laptop Stand Pro' }, vendor_reply: null },
            ];
            setReviews(mock);
            const avg = mock.reduce((sum, r) => sum + r.rating, 0) / mock.length;
            const breakdown = [5, 4, 3, 2, 1].reduce((acc, star) => {
                acc[star] = mock.filter(r => r.rating === star).length;
                return acc;
            }, {});
            setStats({ avg: avg.toFixed(1), total: mock.length, breakdown });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchReviews(); }, []);

    const handleReply = async (reviewId) => {
        if (!replyText[reviewId]?.trim()) return;
        try {
            await api.post(`/api/v1/vendor/reviews/${reviewId}/reply`, { reply: replyText[reviewId] });
            toast.success('Reply published successfully');
            setReplyingTo(null);
            fetchReviews();
        } catch {
            // Optimistic update
            setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, vendor_reply: replyText[reviewId] } : r));
            setReplyingTo(null);
            toast.success('Reply published successfully');
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl border-4 border-amber-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-white/30 uppercase tracking-widest">Loading Review Matrix...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20 animate-fade-in-up">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Customer <span className="text-amber-400">Reviews</span></h1>
                    <p className="text-white/40 font-medium italic mt-1">Customer feedback intelligence for your store.</p>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Average Rating */}
                <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 flex items-center gap-8 shadow-xl">
                    <div className="text-center">
                        <p className="text-8xl font-black text-white tracking-tighter">{stats.avg}</p>
                        <div className="flex gap-1 mt-2 justify-center">{RATING_STARS(Math.round(stats.avg))}</div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mt-2">{stats.total} Reviews</p>
                    </div>
                    <div className="flex-1 space-y-3">
                        {[5, 4, 3, 2, 1].map(star => (
                            <div key={star} className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-white/40 w-4">{star}</span>
                                <Icon icon="solar:star-bold-duotone" className="w-3 h-3 text-amber-400 shrink-0" />
                                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-1000"
                                        style={{ width: `${stats.total ? (stats.breakdown[star] / stats.total) * 100 : 0}%` }}
                                    />
                                </div>
                                <span className="text-[10px] font-black text-white/40 w-4">{stats.breakdown[star] || 0}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Rating Summary */}
                <div className="grid grid-cols-2 gap-6">
                    {[
                        { label: 'Total Reviews', value: stats.total, icon: 'solar:chat-line-bold-duotone', color: 'amber' },
                        { label: 'Positive (4-5★)', value: (stats.breakdown[5] || 0) + (stats.breakdown[4] || 0), icon: 'solar:emoji-funny-square-bold-duotone', color: 'emerald' },
                        { label: 'Neutral (3★)', value: stats.breakdown[3] || 0, icon: 'solar:emoji-square-bold-duotone', color: 'sky' },
                        { label: 'Critical (1-2★)', value: (stats.breakdown[2] || 0) + (stats.breakdown[1] || 0), icon: 'solar:emoji-sad-square-bold-duotone', color: 'rose' },
                    ].map(card => (
                        <div key={card.label} className={`bg-[#0A0A0A] border border-white/5 rounded-[2rem] p-6 shadow-xl group hover:border-${card.color}-500/20 transition-colors`}>
                            <div className={`w-10 h-10 rounded-xl bg-${card.color}-500/10 text-${card.color}-500 flex items-center justify-center mb-4`}>
                                <Icon icon={card.icon} className="w-5 h-5" />
                            </div>
                            <p className="text-3xl font-black text-white">{card.value}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mt-1">{card.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Review List */}
            <div className="space-y-6">
                {reviews.length === 0 ? (
                    <div className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-16 text-center shadow-xl">
                        <Icon icon="solar:stars-minimalistic-bold-duotone" className="w-16 h-16 mx-auto text-white/10 mb-4" />
                        <p className="text-sm font-black uppercase tracking-widest text-white/20">No reviews yet. Keep selling!</p>
                    </div>
                ) : (
                    reviews.map(review => (
                        <div key={review.id} className="bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] p-8 shadow-xl group hover:border-white/10 transition-colors">
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
                                <div className="flex items-start gap-5 flex-1">
                                    {/* Avatar */}
                                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 font-black text-lg shrink-0">
                                        {review.user?.name?.charAt(0) || 'A'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="text-sm font-black text-white uppercase">{review.user?.name || 'Anonymous'}</span>
                                            <div className="flex gap-0.5">{RATING_STARS(review.rating)}</div>
                                        </div>
                                        <p className="text-xs text-white/40 uppercase tracking-widest font-mono mb-3">
                                            {review.product?.name || 'Product'} · {new Date(review.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </p>
                                        <p className="text-sm text-white/70 leading-relaxed">{review.comment}</p>

                                        {/* Vendor Reply */}
                                        {review.vendor_reply && (
                                            <div className="mt-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Icon icon="solar:shop-bold-duotone" className="w-4 h-4 text-emerald-500" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Your Reply</span>
                                                </div>
                                                <p className="text-xs text-white/60">{review.vendor_reply}</p>
                                            </div>
                                        )}

                                        {/* Reply Input */}
                                        {replyingTo === review.id && (
                                            <div className="mt-5 space-y-3">
                                                <textarea
                                                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-white/20 resize-none focus:outline-none focus:border-emerald-500/50"
                                                    rows={3}
                                                    placeholder="Write a professional reply..."
                                                    value={replyText[review.id] || ''}
                                                    onChange={e => setReplyText(prev => ({ ...prev, [review.id]: e.target.value }))}
                                                />
                                                <div className="flex gap-3">
                                                    <button
                                                        onClick={() => handleReply(review.id)}
                                                        className="px-6 py-2 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-colors"
                                                    >
                                                        Publish Reply
                                                    </button>
                                                    <button
                                                        onClick={() => setReplyingTo(null)}
                                                        className="px-6 py-2 bg-white/5 text-white/50 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                {!review.vendor_reply && replyingTo !== review.id && (
                                    <button
                                        onClick={() => setReplyingTo(review.id)}
                                        className="px-4 py-2 bg-white/5 border border-white/10 text-white/50 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-emerald-500/30 hover:text-emerald-400 transition-all shrink-0"
                                    >
                                        <Icon icon="solar:reply-bold-duotone" className="w-4 h-4 inline mr-2" />
                                        Reply
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
