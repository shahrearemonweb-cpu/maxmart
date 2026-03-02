import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/api/v1/vendor/products');
            setProducts(res.data.data || []);
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/api/v1/vendor/products/${id}`);
                toast.success('Product deleted');
                fetchProducts();
            } catch (error) {
                toast.error('Failed to delete product');
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
                <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
                <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Scanning Inventory...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-fade-in-up pb-20">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-2">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2 italic">Product Catalog</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium italic">You have <span className="text-emerald-500 font-bold">{products.length}</span> active listings in your archive.</p>
                </div>
                <div className="flex gap-3">
                    <button className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-emerald-500 transition-all">
                        <Icon icon="solar:filter-bold-duotone" className="w-6 h-6" />
                    </button>
                    <Link to="/vendor/products/create" className="px-8 py-3 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all flex items-center gap-3">
                        <Icon icon="solar:add-circle-bold" className="w-5 h-5" />
                        New Listing
                    </Link>
                </div>
            </div>

            {/* List Section */}
            <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-gray-50/50 dark:bg-gray-800/20 border-b border-gray-100 dark:border-gray-700/50">
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Visual Reference</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic">Catalog Details</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-center">Valuation</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-center">Status</th>
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-widest text-gray-400 italic text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center">
                                        <div className="flex flex-col items-center justify-center gap-4 opacity-40">
                                            <div className="w-20 h-20 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center">
                                                <Icon icon="solar:box-linear" className="w-10 h-10" />
                                            </div>
                                            <p className="text-sm font-black uppercase tracking-widest text-gray-500">Inventory Empty</p>
                                            <Link to="/vendor/products/create" className="text-emerald-500 font-bold hover:underline">Launch your first product</Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                products.map(product => (
                                    <tr key={product.id} className="group hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-all duration-300">
                                        <td className="py-6 px-8">
                                            <div className="relative w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                                                {product.image ? (
                                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                        <Icon icon="solar:gallery-bold-duotone" className="w-6 h-6" />
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex flex-col max-w-[300px]">
                                                <p className="text-[15px] font-black text-gray-900 dark:text-white truncate uppercase tracking-tight">{product.name}</p>
                                                <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-widest">SKU: {product.sku || '---'}</p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                                    <span className="text-[10px] font-black text-gray-500 uppercase">{product.stock} units reserved</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-8 text-center text-gray-900 dark:text-white">
                                            <p className="text-lg font-black tracking-tighter">${parseFloat(product.price).toFixed(2)}</p>
                                            {product.original_price && (
                                                <p className="text-[11px] text-gray-400 line-through italic">${parseFloat(product.original_price).toFixed(2)}</p>
                                            )}
                                        </td>
                                        <td className="py-6 px-8 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 transition-colors group-hover:border-emerald-500/30">
                                                <div className={`w-1.5 h-1.5 rounded-full ${product.is_active ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                                <span className={`text-[10px] font-black uppercase tracking-[0.15em] ${product.is_active ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                                    {product.is_active ? 'Live' : 'Drafted'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-6 px-8">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                                                <Link
                                                    to={`/vendor/products/${product.id}/edit`}
                                                    className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-emerald-500 hover:border-emerald-500/50 shadow-sm transition-all active:scale-90"
                                                >
                                                    <Icon icon="solar:pen-bold-duotone" className="w-5 h-5" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-rose-500 hover:border-rose-500/50 shadow-sm transition-all active:scale-90"
                                                >
                                                    <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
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
        </div>
    );
}

