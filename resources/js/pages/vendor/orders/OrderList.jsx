import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const STATUS_STYLES = {
    pending: { class: 'bg-amber-500/10 text-amber-500 border-amber-500/20', icon: 'solar:clock-circle-bold-duotone' },
    processing: { class: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20', icon: 'solar:refresh-bold-duotone' },
    shipped: { class: 'bg-sky-500/10 text-sky-500 border-sky-500/20', icon: 'solar:delivery-bold-duotone' },
    delivered: { class: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', icon: 'solar:check-circle-bold-duotone' },
    cancelled: { class: 'bg-rose-500/10 text-rose-500 border-rose-500/20', icon: 'solar:close-circle-bold-duotone' },
};

function StatusBadge({ status }) {
    const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
    return (
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${style.class} transition-colors group-hover:bg-opacity-20`}>
            <Icon icon={style.icon} className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-[0.15em]">{status}</span>
        </div>
    );
}

export default function OrderList() {
    const [orderItems, setOrderItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/api/v1/vendor/orders');
            setOrderItems(res.data.data || []);
        } catch (error) {
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchOrders(); }, []);

    const handleStatusUpdate = async (orderItemId, newStatus) => {
        setUpdatingStatus(true);
        try {
            await api.patch(`/api/v1/vendor/orders/${orderItemId}/status`, { status: newStatus });
            toast.success('Inventory status updated');
            fetchOrders();
            setSelectedItem(null);
        } catch (error) {
            toast.error('Failed to update protocol');
        } finally {
            setUpdatingStatus(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
                <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Retrieving Manifests...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in-up pb-20">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-2">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2 italic">Operation Manifests</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium italic">Monitoring <span className="text-emerald-500 font-bold">{orderItems.length}</span> active transactions in your sector.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-8 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all flex items-center gap-2">
                        <Icon icon="solar:printer-minimalistic-bold-duotone" className="w-5 h-5" /> Export PDF
                    </button>
                </div>
            </div>

            {/* List Section */}
            <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1000px]">
                        <thead>
                            <tr className="bg-gray-50/50 dark:bg-gray-800/20 border-b border-gray-100 dark:border-gray-700/50">
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Signature</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Client Identity</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Component</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-center">Revenue</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-center">Operational State</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-right">Access</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                            {orderItems.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-24 text-center">
                                        <div className="flex flex-col items-center justify-center gap-4 opacity-40">
                                            <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center">
                                                <Icon icon="solar:cart-large-linear" className="w-10 h-10" />
                                            </div>
                                            <p className="text-sm font-black uppercase tracking-widest text-gray-500">No Manifests Detected</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                orderItems.map(item => (
                                    <tr key={item.id} className="group hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-all duration-300">
                                        <td className="py-6 px-8 font-mono font-bold text-emerald-500">#{item.order_id}</td>
                                        <td className="py-6 px-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 font-black text-xs">
                                                    {item.order?.user?.name?.charAt(0) || 'G'}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-black text-gray-900 dark:text-white uppercase">{item.order?.user?.name || 'Guest User'}</span>
                                                    <span className="text-[10px] text-gray-400 font-bold uppercase">{new Date(item.created_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-black text-gray-900 dark:text-white truncate max-w-[200px] uppercase">{item.product?.name || '---'}</span>
                                                <span className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Quantity: {item.quantity}</span>
                                            </div>
                                        </td>
                                        <td className="py-6 px-8 text-center font-black text-gray-900 dark:text-white">
                                            ${parseFloat(item.vendor_earning).toFixed(2)}
                                        </td>
                                        <td className="py-6 px-8 text-center">
                                            <StatusBadge status={item.order?.status || 'pending'} />
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                                <button
                                                    onClick={() => setSelectedItem(item)}
                                                    className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-emerald-500 hover:border-emerald-500/50 shadow-sm transition-all active:scale-90"
                                                >
                                                    <Icon icon="solar:settings-bold-duotone" className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Status Update Modal */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gray-900/10 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedItem(null)} />
                    <div className="relative bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[40px] p-10 shadow-2xl max-w-sm w-full mx-4 animate-slide-in-up">
                        <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 mb-8">
                            <Icon icon="solar:refresh-bold-duotone" className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter mb-1 uppercase">Protocol Update</h3>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8 italic">Manifest #{selectedItem.order_id}</p>

                        <div className="space-y-2">
                            {Object.keys(STATUS_STYLES).map(status => (
                                <button
                                    key={status}
                                    onClick={() => handleStatusUpdate(selectedItem.id, status)}
                                    disabled={updatingStatus}
                                    className={`w-full py-4 px-6 rounded-[20px] text-[10px] font-black uppercase tracking-[0.2em] border transition-all flex items-center justify-between group disabled:opacity-50 ${selectedItem.order?.status === status
                                        ? 'bg-emerald-500 text-white border-emerald-500'
                                        : 'bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 border-gray-100 dark:border-gray-700 hover:border-emerald-500/30'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon icon={STATUS_STYLES[status].icon} className="w-5 h-5" />
                                        {status}
                                    </div>
                                    {selectedItem.order?.status === status && <Icon icon="solar:check-circle-bold" className="w-4 h-4" />}
                                </button>
                            ))}
                        </div>

                        <button onClick={() => setSelectedItem(null)} className="mt-8 w-full py-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors italic">
                            Abort Changes
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

