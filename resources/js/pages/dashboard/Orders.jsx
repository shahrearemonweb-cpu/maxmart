import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];
const STATUS_STYLES = {
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [returnReason, setReturnReason] = useState('');
    const [showReturn, setShowReturn] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get('/api/v1/user/orders');
                setOrders(data.data ?? []);
            } catch { toast.error('Failed to load orders'); }
            finally { setLoading(false); }
        };
        load();
    }, []);

    const loadDetail = async (id) => {
        try {
            const { data } = await api.get(`/api/v1/user/orders/${id}`);
            setSelectedOrder(data);
        } catch { toast.error('Failed to load order details'); }
    };

    const handleCancel = async (id) => {
        if (!confirm('Cancel this order?')) return;
        setActionLoading(true);
        try {
            await api.post(`/api/v1/user/orders/${id}/cancel`);
            toast.success('Order cancelled');
            setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'cancelled', is_cancellable: false } : o));
            if (selectedOrder?.id === id) setSelectedOrder(prev => ({ ...prev, status: 'cancelled', is_cancellable: false }));
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Failed to cancel');
        } finally { setActionLoading(false); }
    };

    const handleReturn = async () => {
        if (!returnReason.trim()) { toast.warning('Please enter a reason.'); return; }
        setActionLoading(true);
        try {
            await api.post(`/api/v1/user/orders/${selectedOrder.id}/return`, { reason: returnReason });
            toast.success('Return request submitted');
            setShowReturn(false);
            setReturnReason('');
            setSelectedOrder(prev => ({ ...prev, is_returnable: false }));
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Failed to submit return');
        } finally { setActionLoading(false); }
    };

    if (loading) return <div className="flex justify-center py-16"><div className="w-10 h-10 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-black text-gray-800 dark:text-white">My Orders</h1>
                <p className="text-sm text-gray-400 mt-0.5">{orders.length} orders in your history</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
                {/* Order List */}
                <div className="lg:col-span-1 space-y-3">
                    {orders.length === 0 ? (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl p-10 text-center border border-gray-100 dark:border-white/10">
                            <Icon icon="solar:box-minimalistic-bold-duotone" className="w-12 h-12 mx-auto text-gray-200 dark:text-gray-600 mb-3" />
                            <p className="font-semibold text-gray-500">No orders yet</p>
                            <Link to="/shop" className="mt-3 inline-block text-xs font-bold text-violet-600 hover:underline">Start shopping</Link>
                        </div>
                    ) : (
                        orders.map(order => (
                            <button
                                key={order.id}
                                onClick={() => loadDetail(order.id)}
                                className={`w-full text-left bg-white dark:bg-gray-800 rounded-2xl p-4 border transition-all shadow-sm hover:shadow-md ${selectedOrder?.id === order.id ? 'border-violet-400 ring-2 ring-violet-400/30' : 'border-gray-100 dark:border-white/10'}`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold text-gray-800 dark:text-white">#{order.id}</span>
                                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${STATUS_STYLES[order.status] ?? STATUS_STYLES.pending}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()} · {order.items?.length ?? 0} item(s)</p>
                                <p className="text-sm font-black text-violet-600 dark:text-violet-400 mt-1">${parseFloat(order.total_amount ?? 0).toFixed(2)}</p>
                            </button>
                        ))
                    )}
                </div>

                {/* Order Detail */}
                <div className="lg:col-span-2">
                    {!selectedOrder ? (
                        <div className="h-full flex items-center justify-center bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-200 dark:border-white/10 p-12">
                            <div className="text-center">
                                <Icon icon="solar:bill-list-bold-duotone" className="w-14 h-14 mx-auto text-gray-200 dark:text-gray-600 mb-3" />
                                <p className="font-semibold text-gray-400">Select an order to see details</p>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
                            {/* Detail Header */}
                            <div className="px-5 py-4 border-b border-gray-100 dark:border-white/10 flex items-center justify-between">
                                <div>
                                    <h2 className="font-bold text-gray-800 dark:text-white">Order #{selectedOrder.id}</h2>
                                    <p className="text-xs text-gray-400">{new Date(selectedOrder.created_at).toLocaleString()}</p>
                                </div>
                                <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${STATUS_STYLES[selectedOrder.status]}`}>
                                    {selectedOrder.status}
                                </span>
                            </div>

                            {/* Status Timeline */}
                            {selectedOrder.status !== 'cancelled' && (
                                <div className="px-5 py-4 border-b border-gray-100 dark:border-white/10">
                                    <div className="flex items-center gap-0">
                                        {STATUS_STEPS.map((step, i) => {
                                            const currentIdx = STATUS_STEPS.indexOf(selectedOrder.status);
                                            const done = i <= currentIdx;
                                            return (
                                                <div key={step} className="flex items-center flex-1 last:flex-none">
                                                    <div className="flex flex-col items-center">
                                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 transition-colors ${done ? 'bg-violet-600 border-violet-600 text-white' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-white/20 text-gray-400'}`}>
                                                            {done ? <Icon icon="solar:check-circle-bold" className="w-4 h-4" /> : i + 1}
                                                        </div>
                                                        <span className="text-[9px] font-bold uppercase text-gray-400 mt-1 capitalize hidden sm:block">{step}</span>
                                                    </div>
                                                    {i < STATUS_STEPS.length - 1 && (
                                                        <div className={`flex-1 h-0.5 mx-1 transition-colors ${i < currentIdx ? 'bg-violet-500' : 'bg-gray-200 dark:bg-white/10'}`} />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Items */}
                            <div className="divide-y divide-gray-100 dark:divide-white/10">
                                {(selectedOrder.items ?? []).map(item => (
                                    <div key={item.id} className="flex items-center gap-4 px-5 py-3">
                                        <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/10 overflow-hidden flex-shrink-0">
                                            {item.product?.image
                                                ? <img src={`/storage/${item.product.image}`} alt="" className="w-full h-full object-cover" />
                                                : <Icon icon="solar:box-bold-duotone" className="w-full h-full p-3 text-gray-300" />
                                            }
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">{item.product?.name ?? 'Product'}</p>
                                            <p className="text-xs text-gray-400">Qty: {item.quantity} × ${parseFloat(item.price ?? 0).toFixed(2)}</p>
                                        </div>
                                        <p className="text-sm font-bold text-gray-800 dark:text-white">${(item.quantity * parseFloat(item.price ?? 0)).toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Total & Actions */}
                            <div className="px-5 py-4 border-t border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">Total</span>
                                    <span className="text-lg font-black text-violet-600 dark:text-violet-400">${parseFloat(selectedOrder.total_amount ?? 0).toFixed(2)}</span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {selectedOrder.is_cancellable && (
                                        <button onClick={() => handleCancel(selectedOrder.id)} disabled={actionLoading}
                                            className="px-4 py-2 text-xs font-bold rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50">
                                            Cancel Order
                                        </button>
                                    )}
                                    {selectedOrder.is_returnable && (
                                        <button onClick={() => setShowReturn(true)}
                                            className="px-4 py-2 text-xs font-bold rounded-full border border-amber-200 text-amber-600 hover:bg-amber-50 transition-colors">
                                            Request Return
                                        </button>
                                    )}
                                </div>

                                {/* Return form */}
                                {showReturn && (
                                    <div className="mt-4 space-y-2">
                                        <textarea
                                            value={returnReason}
                                            onChange={e => setReturnReason(e.target.value)}
                                            placeholder="Reason for return…"
                                            rows={3}
                                            className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-violet-400 transition-colors resize-none"
                                        />
                                        <div className="flex gap-2">
                                            <button onClick={handleReturn} disabled={actionLoading}
                                                className="px-4 py-2 bg-violet-600 text-white text-xs font-bold rounded-full hover:bg-violet-700 transition-colors disabled:opacity-50">
                                                Submit Return
                                            </button>
                                            <button onClick={() => setShowReturn(false)}
                                                className="px-4 py-2 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-xs font-bold rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
