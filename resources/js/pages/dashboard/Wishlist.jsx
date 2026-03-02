import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';
import { useCart } from '../../context/CartContext';

export default function Wishlist() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get('/api/v1/user/wishlist');
                setItems(data);
            } catch { toast.error('Failed to load wishlist'); }
            finally { setLoading(false); }
        };
        load();
    }, []);

    const handleRemove = async (itemId) => {
        try {
            await api.post('/api/v1/user/wishlist/toggle', { product_id: items.find(i => i.id === itemId)?.product_id });
            setItems(prev => prev.filter(i => i.id !== itemId));
            toast.success('Removed from wishlist');
        } catch { toast.error('Failed to remove item'); }
    };

    const handleMoveToCart = async (item) => {
        try {
            // Add to cart context first
            if (addToCart) addToCart(item.product, 1);
            await api.post(`/api/v1/user/wishlist/${item.id}/move-to-cart`);
            setItems(prev => prev.filter(i => i.id !== item.id));
            toast.success('Moved to cart!');
        } catch { toast.error('Failed to move to cart'); }
    };

    if (loading) return <div className="flex justify-center py-16"><div className="w-10 h-10 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-black text-gray-800 dark:text-white">Wishlist</h1>
                <p className="text-sm text-gray-400 mt-0.5">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
            </div>

            {items.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 p-16 text-center">
                    <Icon icon="solar:heart-bold-duotone" className="w-16 h-16 mx-auto text-gray-200 dark:text-gray-600 mb-4" />
                    <h3 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-2">Your wishlist is empty</h3>
                    <p className="text-sm text-gray-400 mb-6">Save products you love and they'll appear here.</p>
                    <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-2.5 bg-violet-600 text-white text-sm font-bold rounded-full hover:bg-violet-700 transition-colors">
                        <Icon icon="solar:bag-bold-duotone" className="w-4 h-4" /> Browse Products
                    </Link>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {items.map(item => {
                        const product = item.product;
                        if (!product) return null;
                        return (
                            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="relative aspect-square bg-gray-100 dark:bg-white/5 overflow-hidden">
                                    {product.image
                                        ? <img src={`/storage/${product.image}`} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        : <div className="w-full h-full flex items-center justify-center"><Icon icon="solar:box-bold-duotone" className="w-12 h-12 text-gray-300 dark:text-gray-600" /></div>
                                    }
                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white dark:bg-gray-900 shadow-md flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
                                    >
                                        <Icon icon="solar:heart-bold" className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="p-4">
                                    <Link to={`/product/${product.slug}`} className="text-sm font-bold text-gray-800 dark:text-white hover:text-violet-600 transition-colors line-clamp-2">
                                        {product.name}
                                    </Link>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <span className="text-lg font-black text-violet-600 dark:text-violet-400">${parseFloat(product.price).toFixed(2)}</span>
                                        {product.original_price && parseFloat(product.original_price) > parseFloat(product.price) && (
                                            <span className="text-xs text-gray-400 line-through">${parseFloat(product.original_price).toFixed(2)}</span>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleMoveToCart(item)}
                                        className="mt-3 w-full py-2 bg-violet-600 text-white text-xs font-bold rounded-xl hover:bg-violet-700 transition-colors flex items-center justify-center gap-1.5"
                                    >
                                        <Icon icon="solar:cart-large-bold-duotone" className="w-4 h-4" /> Add to Cart
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
