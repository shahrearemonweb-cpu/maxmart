import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Detailed Order State
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/v1/admin/orders', {
                params: { search, status: statusFilter, page }
            });
            setOrders(data.data.data);
            setTotalPages(data.data.last_page);
        } catch (error) {
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    const fetchOrderDetails = async (id) => {
        try {
            const { data } = await api.get(`/api/v1/admin/orders/${id}`);
            setSelectedOrder(data.data);
            setShowModal(true);
        } catch (error) {
            toast.error("Failed to retrieve order intelligence");
        }
    };

    const updateOrderStatus = async (id, statusData) => {
        setUpdatingStatus(true);
        try {
            await api.put(`/api/v1/admin/orders/${id}`, statusData);
            toast.success("Order parameters updated");
            if (selectedOrder) {
                // Refresh local details
                const { data } = await api.get(`/api/v1/admin/orders/${id}`);
                setSelectedOrder(data.data);
            }
            fetchOrders();
        } catch (error) {
            toast.error("Status synchronization failed");
        } finally {
            setUpdatingStatus(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchOrders();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [search, statusFilter, page]);

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'completed':
            case 'delivered':
                return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'processing':
            case 'shipped':
                return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            case 'pending':
                return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'cancelled':
            case 'refunded':
                return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    if (loading && page === 1 && orders.length === 0) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:globus-bold-duotone" className="w-16 h-16 text-amber-500/20 animate-spin-slow mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500/40 mt-6 italic">Tracking Marketplace Currents</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-2xl shadow-amber-500/5">
                            <Icon icon="solar:bill-list-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Order <span className="text-amber-500">Registry</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Real-time transaction flow and logistics monitoring.</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <Icon icon="solar:magnifer-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input
                            type="text"
                            placeholder="SEARCH REFERENCE..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-16 pr-8 text-[11px] font-black italic text-white focus:outline-none focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10 w-full md:w-80 placeholder-white/10 transition-all uppercase tracking-widest"
                        />
                    </div>

                    <div className="relative flex-1 md:flex-none">
                        <Icon icon="solar:filter-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 pointer-events-none" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-16 pr-12 text-[11px] font-black italic text-white focus:outline-none focus:border-amber-500/50 appearance-none w-full md:w-64 cursor-pointer uppercase tracking-widest"
                        >
                            <option className="bg-[#0A0A0A]" value="all">Global Matrix</option>
                            <option className="bg-[#0A0A0A] text-amber-500" value="pending">Pending</option>
                            <option className="bg-[#0A0A0A] text-blue-400" value="processing">Processing</option>
                            <option className="bg-[#0A0A0A] text-emerald-400" value="delivered">Delivered</option>
                            <option className="bg-[#0A0A0A] text-rose-500" value="cancelled">Cancelled</option>
                        </select>
                        <Icon icon="solar:alt-arrow-down-bold-duotone" className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* List Section */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-3xl relative backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.01]">
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Transaction Ref</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Merchant Client</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Financial Value</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Logistic State</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic text-right">Ops</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.03]">
                            {orders.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-20">
                                            <Icon icon="solar:ghost-bold-duotone" className="w-16 h-16" />
                                            <p className="text-xs font-black uppercase tracking-[0.3em] italic">No transaction records found in localized sector.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                            {orders.map(order => (
                                <tr key={order.id} className="group hover:bg-white/[0.02] transition-all cursor-pointer" onClick={() => fetchOrderDetails(order.id)}>
                                    <td className="py-7 px-10">
                                        <div className="flex flex-col">
                                            <div className="font-black text-white text-lg tracking-tighter group-hover:text-amber-500 transition-colors italic">#{order.id}</div>
                                            <div className="text-[10px] font-bold text-white/20 tracking-[0.1em] mt-1">
                                                TIMESTAMP: {new Date(order.created_at).toLocaleString().toUpperCase()}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-7 px-10">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-amber-500 group-hover:border-amber-500/20 transition-all">
                                                <Icon icon="solar:user-bold-duotone" className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-white uppercase italic tracking-tight">{order.user?.name || 'GUEST_PROTO'}</span>
                                                <span className="text-[9px] text-white/20 font-mono tracking-widest uppercase">{order.user?.email || 'N/A'}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-7 px-10">
                                        <div className="flex flex-col gap-1">
                                            <div className="text-lg font-black text-emerald-400 italic tracking-tighter">${parseFloat(order.total_amount || order.original_amount).toLocaleString()}</div>
                                            <div className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg w-fit border ${order.payment_status?.toLowerCase() === 'paid' ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5' : 'border-rose-500/20 text-rose-500 bg-rose-500/5'
                                                }`}>
                                                {order.payment_status} via {order.payment_method?.toUpperCase()}
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-7 px-10">
                                        <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-2xl transition-all ${getStatusStyle(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>

                                    <td className="py-7 px-10 text-right">
                                        <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white/20 group-hover:text-white group-hover:bg-amber-500 group-hover:border-amber-500 flex items-center justify-center transition-all shadow-xl active:scale-90 ml-auto">
                                            <Icon icon="solar:eye-scan-bold-duotone" className="w-6 h-6" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="border-t border-white/5 p-8 flex items-center justify-between bg-white/[0.01]">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">SECTOR ANALYSIS: PAGE {page} OF {totalPages}</p>
                        <div className="flex gap-4">
                            <button
                                disabled={page === 1}
                                onClick={(e) => { e.stopPropagation(); setPage(p => p - 1); }}
                                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed hover:bg-white/10 transition-all active:scale-95"
                            >
                                <Icon icon="solar:alt-arrow-left-bold-duotone" className="w-6 h-6" />
                            </button>
                            <button
                                disabled={page === totalPages}
                                onClick={(e) => { e.stopPropagation(); setPage(p => p + 1); }}
                                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed hover:bg-white/10 transition-all active:scale-95"
                            >
                                <Icon icon="solar:alt-arrow-right-bold-duotone" className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Detailed Intelligence Modal (Order Details) */}
            {showModal && selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-12 duration-700">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-3xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                                    <Icon icon="solar:bill-check-bold-duotone" className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">Transaction Review</h2>
                                    <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.5em] mt-1 italic">INTEL_REF: #{selectedOrder.id} // SEC_AUTH_PASSED</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold-duotone" className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Modal Content - Scrollable */}
                        <div className="flex-1 overflow-y-auto p-12 space-y-12">
                            {/* Grid Configuration */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                {/* Section: Logistics Matrix */}
                                <div className="lg:col-span-2 space-y-10">
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                                            <Icon icon="solar:box-bold-duotone" className="w-5 h-5 text-amber-500" />
                                            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40 italic">Consignment Manifest</h3>
                                        </div>
                                        <div className="space-y-4">
                                            {selectedOrder.items?.map((item, idx) => (
                                                <div key={idx} className="flex gap-6 p-6 bg-white/[0.02] border border-white/5 rounded-[2rem] group hover:border-white/10 transition-all">
                                                    <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex-none">
                                                        {item.product?.image ? (
                                                            <img src={`/storage/${item.product.image}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center opacity-20"><Icon icon="solar:box-linear" className="w-8 h-8" /></div>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0 py-2 flex flex-col justify-between">
                                                        <div>
                                                            <h4 className="text-white font-black uppercase italic tracking-tighter text-lg truncate group-hover:text-amber-500 transition-colors">{item.product?.name}</h4>
                                                            <div className="flex items-center gap-3 mt-1 text-[10px] font-black uppercase tracking-widest text-white/20">
                                                                <span>SKU: {item.product?.sku || 'N/A'}</span>
                                                                <span className="w-1 h-1 rounded-full bg-white/10"></span>
                                                                <span>VENDOR: {item.vendor?.shop_name || 'MARKETPLACE'}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between items-end">
                                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 italic">QTY: {item.quantity}</span>
                                                            <span className="text-xl font-black text-white italic tracking-tighter">${parseFloat(item.price * item.quantity).toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Section: Entity Details */}
                                <div className="space-y-10">
                                    {/* Sub-Section: Client Vector */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                                            <Icon icon="solar:user-rounded-bold-duotone" className="w-5 h-5 text-amber-500" />
                                            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40 italic">Client Vector</h3>
                                        </div>
                                        <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2rem] space-y-4">
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">DESIGNATION</p>
                                                <p className="text-white font-black italic uppercase text-lg tracking-tighter">{selectedOrder.user?.name || 'GUEST_ENTITY'}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">COMM_LINK</p>
                                                <p className="text-white/60 font-mono text-xs">{selectedOrder.user?.email || 'OFFLINE'}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">DEPLOYMENT_COORD</p>
                                                <p className="text-white/60 text-xs italic leading-relaxed uppercase">
                                                    {selectedOrder.shipping_address?.address}, {selectedOrder.shipping_address?.city}<br />
                                                    {selectedOrder.shipping_address?.state}, {selectedOrder.shipping_address?.country}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Sub-Section: Financial Summary */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                                            <Icon icon="solar:wad-of-money-bold-duotone" className="w-5 h-5 text-emerald-500" />
                                            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-white/40 italic">Financial Summary</h3>
                                        </div>
                                        <div className="bg-emerald-500/5 border border-emerald-500/10 p-8 rounded-[2rem] space-y-4">
                                            <div className="flex justify-between items-center opacity-60">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100 italic">Subtotal</span>
                                                <span className="text-sm font-black text-emerald-100">${parseFloat(selectedOrder.total_amount).toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between items-center opacity-60">
                                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100 italic">Logistics Fee</span>
                                                <span className="text-sm font-black text-emerald-100">$0.00</span>
                                            </div>
                                            <div className="pt-4 border-t border-emerald-500/20 flex justify-between items-center">
                                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 italic">Total Value</span>
                                                <span className="text-2xl font-black text-emerald-400 tracking-tighter italic">${parseFloat(selectedOrder.total_amount).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer - Status Orcherstration */}
                        <div className="p-12 border-t border-white/5 bg-white/[0.01] flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic px-1">Logistics Orchestration</span>
                                <div className="flex flex-wrap gap-2">
                                    {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => updateOrderStatus(selectedOrder.id, { status })}
                                            disabled={updatingStatus || selectedOrder.status === status}
                                            className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all active:scale-95 disabled:opacity-50 ${selectedOrder.status === status
                                                    ? 'bg-amber-500 border-amber-500 text-black shadow-2xl shadow-amber-500/20'
                                                    : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/20'
                                                }`}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 items-end">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic px-1 text-right">Payment Verification</span>
                                <div className="flex gap-2">
                                    {['pending', 'paid', 'refunded'].map((pStatus) => (
                                        <button
                                            key={pStatus}
                                            onClick={() => updateOrderStatus(selectedOrder.id, { payment_status: pStatus })}
                                            disabled={updatingStatus || selectedOrder.payment_status === pStatus}
                                            className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all active:scale-95 disabled:opacity-50 ${selectedOrder.payment_status === pStatus
                                                    ? 'bg-emerald-500 border-emerald-500 text-white italic shadow-2xl shadow-emerald-500/20'
                                                    : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/20'
                                                }`}
                                        >
                                            {pStatus}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
