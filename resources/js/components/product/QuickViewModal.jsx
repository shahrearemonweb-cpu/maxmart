import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const QuickViewModal = ({ product, isOpen, onClose }) => {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [addedFeedback, setAddedFeedback] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setQuantity(1);
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen || !product) return null;

    const {
        name,
        slug,
        image,
        price,
        originalPrice,
        description,
        stock = 10,
        vendor: initialVendor,
        vendorSlug
    } = product;

    const discountPercent = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    const handleAddToCart = () => {
        if (stock === 0) return;
        addToCart(product, quantity);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 1500);
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 group/modal">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative w-full max-w-4xl bg-white rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-scale-in">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 w-10 h-10 bg-black/5 hover:bg-black/10 rounded-full flex items-center justify-center transition-colors shadow-sm"
                >
                    <Icon icon="solar:close-square-bold" className="w-5 h-5 text-black/60" />
                </button>

                {/* Left: Image Gallery */}
                <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center relative p-8">
                    {discountPercent > 0 && (
                        <div className="absolute top-6 left-6 z-20 bg-black text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                            <Icon icon="solar:tag-bold" className="w-3 h-3 text-[var(--color-brand)]" />
                            -{discountPercent}%
                        </div>
                    )}
                    <img
                        src={image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&h=800&fit=crop'}
                        alt={name}
                        className="w-full h-auto max-h-[500px] object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Right: Details */}
                <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col max-h-[85vh] overflow-y-auto">
                    <div className="mb-6 border-b border-gray-100 pb-6">
                        <Link to={`/product/${slug}`} onClick={onClose} className="block group">
                            <h2 className="text-2xl sm:text-3xl font-black text-black leading-tight tracking-tight group-hover:text-[var(--color-brand)] transition-colors">
                                {name}
                            </h2>
                        </Link>

                        <div className="flex items-center gap-4 mt-4">
                            <div className="flex items-end gap-2">
                                <span className="text-3xl font-black text-black">${Number(price || 0).toFixed(2)}</span>
                                {originalPrice && originalPrice > price && (
                                    <span className="text-lg font-bold text-gray-300 line-through mb-1">
                                        ${Number(originalPrice).toFixed(2)}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mb-8 flex-1">
                        <p className="text-sm font-medium text-gray-500 leading-relaxed mb-6">
                            {description || 'Enjoy premium aesthetics and exceptional performance with this carefully curated piece from our archive. Designed for those who appreciate true craftsmanship.'}
                        </p>

                        <div className="flex items-center gap-3">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Inventory Status:</span>
                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${stock > 0 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                                {stock > 0 ? `${stock} available` : 'Sold Archive'}
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto space-y-4">
                        <div className="flex gap-4">
                            {/* Quantity */}
                            <div className="flex items-center justify-between border-2 border-gray-100 rounded-2xl px-2 w-32 bg-white">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                                >
                                    <Icon icon="solar:minus-bold" className="w-4 h-4" />
                                </button>
                                <span className="font-black text-sm">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(q => stock > q ? q + 1 : q)}
                                    className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
                                >
                                    <Icon icon="solar:plus-bold" className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <Button
                                onClick={handleAddToCart}
                                disabled={stock === 0}
                                className={`flex-1 h-14 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${addedFeedback
                                    ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20'
                                    : stock === 0
                                        ? 'bg-gray-200 text-gray-400'
                                        : 'bg-black text-white hover:bg-[var(--color-brand)] shadow-xl'
                                    }`}
                            >
                                {addedFeedback ? (
                                    <>
                                        <Icon icon="solar:check-read-bold" className="w-5 h-5" />
                                        Added to Bag
                                    </>
                                ) : (
                                    <>
                                        <Icon icon="solar:cart-large-bold" className="w-5 h-5" />
                                        {stock === 0 ? 'Exhausted' : 'Acquire Module'}
                                    </>
                                )}
                            </Button>
                        </div>

                        <Link
                            to={`/product/${slug}`}
                            onClick={onClose}
                            className="block w-full text-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors py-2"
                        >
                            View Full Technical Specs
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
