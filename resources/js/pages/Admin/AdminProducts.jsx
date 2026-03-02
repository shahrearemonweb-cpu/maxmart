import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/v1/admin/products', {
                params: { search, status: statusFilter, page }
            });
            setProducts(data.data.data);
            setTotalPages(data.data.last_page);
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchProducts();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [search, statusFilter, page]);

    const handleStatusChange = async (productId, newStatus) => {
        try {
            await api.patch(`/api/v1/admin/products/${productId}/status`, { status: newStatus });
            toast.success(`Product marked as ${newStatus}`);
            fetchProducts();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'published': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'draft': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'suspended': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            case 'rejected': return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                        <Icon icon="solar:box-bold-duotone" className="w-8 h-8 text-[var(--color-brand)]" />
                        Product Directory
                    </h1>
                    <p className="text-sm text-white/50 mt-1">Review, monitor, and moderate global catalog listings.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Icon icon="solar:magnifer-linear" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                            type="text"
                            placeholder="Search by name or SKU..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] w-72 placeholder-white/20 transition-all font-bold"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl py-3 px-6 text-sm text-white font-bold focus:outline-none focus:border-[var(--color-brand)] appearance-none outline-none cursor-pointer"
                    >
                        <option className="bg-[#111]" value="all">All Statuses</option>
                        <option className="bg-[#111] text-emerald-400" value="published">Published</option>
                        <option className="bg-[#111] text-amber-400" value="draft">Draft / Pending</option>
                        <option className="bg-[#111] text-rose-400" value="suspended">Suspended</option>
                        <option className="bg-[#111] text-zinc-400" value="rejected">Rejected</option>
                    </select>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden relative">
                {loading && (
                    <div className="absolute inset-0 z-20 bg-[#0A0A0A]/80 backdrop-blur-sm flex items-center justify-center">
                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-10 h-10 text-[var(--color-brand)] animate-spin-slow" />
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Product</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Vendor</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Pricing / Stock</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Status</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {products.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="py-12 text-center text-white/40 text-sm font-bold">
                                        No products found matching criteria.
                                    </td>
                                </tr>
                            )}
                            {products.map(product => {
                                const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
                                const primaryImage = images && images.length > 0 ? images[0] : null;

                                return (
                                    <tr key={product.id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-4 px-6 md:w-96 max-w-sm">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0">
                                                    {primaryImage ? (
                                                        <img src={`/storage/${primaryImage}`} alt="product" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-white/20">
                                                            <Icon icon="solar:gallery-remove-bold-duotone" className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-bold text-white text-sm group-hover:text-[var(--color-brand)] transition-colors truncate">{product.name}</div>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-white/40 truncate bg-white/5 px-2 py-0.5 rounded-md">SKU: {product.sku}</span>
                                                        {product.category && <span className="text-[9px] font-black uppercase tracking-widest text-[var(--color-brand)]/70 truncate bg-[var(--color-brand)]/10 px-2 py-0.5 rounded-md">{product.category.name}</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-2 text-xs text-white/80 font-bold">
                                                <Icon icon="solar:shop-bold-duotone" className="w-4 h-4 text-white/40" />
                                                {product.vendor?.shop_name || <span className="text-white/30 italic">Unknown</span>}
                                            </div>
                                        </td>

                                        <td className="py-4 px-6">
                                            <div className="space-y-1">
                                                <div className="text-sm font-black text-white">${parseFloat(product.price).toFixed(2)}</div>
                                                <div className={`text-[10px] font-bold uppercase tracking-widest ${product.stock > 10 ? 'text-emerald-400' : product.stock > 0 ? 'text-amber-400' : 'text-rose-400'}`}>
                                                    {product.stock} in stock
                                                </div>
                                            </div>
                                        </td>

                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-dashed ${getStatusStyle(product.status)} block w-fit`}>
                                                {product.status}
                                            </span>
                                        </td>

                                        <td className="py-4 px-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                {product.status === 'draft' && (
                                                    <>
                                                        <button onClick={() => handleStatusChange(product.id, 'published')} className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all border border-emerald-500/20" title="Approve Product">
                                                            <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleStatusChange(product.id, 'rejected')} className="w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 hover:bg-zinc-500 hover:text-white flex items-center justify-center transition-all border border-zinc-500/20" title="Reject Product">
                                                            <Icon icon="solar:close-circle-bold-duotone" className="w-5 h-5" />
                                                        </button>
                                                    </>
                                                )}
                                                {product.status === 'published' && (
                                                    <button onClick={() => handleStatusChange(product.id, 'suspended')} className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all border border-rose-500/20" title="Suspend Listing">
                                                        <Icon icon="solar:shield-warning-bold-duotone" className="w-5 h-5" />
                                                    </button>
                                                )}
                                                {(product.status === 'suspended' || product.status === 'rejected') && (
                                                    <button onClick={() => handleStatusChange(product.id, 'published')} className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all border border-emerald-500/20" title="Republish Product">
                                                        <Icon icon="solar:play-circle-bold-duotone" className="w-5 h-5" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="border-t border-white/5 p-4 flex items-center justify-between">
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Page {page} of {totalPages}</p>
                        <div className="flex gap-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(p => p - 1)}
                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Icon icon="solar:alt-arrow-left-linear" className="w-5 h-5" />
                            </button>
                            <button
                                disabled={page === totalPages}
                                onClick={() => setPage(p => p + 1)}
                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Icon icon="solar:alt-arrow-right-linear" className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminProducts;
