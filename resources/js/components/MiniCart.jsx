import { useCart } from '../context/CartContext';
import { Icon } from '@iconify/react';
import Button from './ui/Button';
import { Link } from 'react-router-dom';

const MiniCart = () => {
    const { items, cartSubtotal, cartShipping, cartTax, cartTotal, removeFromCart, updateQuantity, isCartOpen, closeCart } = useCart();

    if (!isCartOpen) return null;

    // Group items by vendor
    const groupedItems = items.reduce((acc, item) => {
        const vendorId = item.vendor?.id || 'default';
        if (!acc[vendorId]) {
            acc[vendorId] = {
                vendor: item.vendor || { name: 'Direct from MaxMart' },
                items: []
            };
        }
        acc[vendorId].items.push(item);
        return acc;
    }, {});

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-700 fade-in"
                onClick={closeCart}
            />

            {/* Panel */}
            <div className="absolute inset-y-0 right-0 w-full max-w-[420px] bg-white/80 backdrop-blur-3xl border-l border-white/40 shadow-[-40px_0_100px_-20px_rgba(0,0,0,0.15)] flex flex-col slide-in-right ring-1 ring-black/5">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.04]">
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-xl font-black text-black uppercase tracking-tighter leading-none">Your Bag</h2>
                        <span className="text-[10px] font-black text-white bg-[var(--color-brand)] px-2 py-0.5 rounded-full uppercase tracking-widest">{items.length}</span>
                    </div>
                    <button
                        onClick={closeCart}
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-black/5 hover:bg-black/10 transition-all active:scale-95 group"
                    >
                        <Icon icon="solar:close-square-bold" className="w-5 h-5 text-black/60 group-hover:text-black transition-colors" />
                    </button>
                </div>

                {/* Shipping Progress */}
                {items.length > 0 && (
                    <div className="px-8 py-6 bg-gradient-to-b from-transparent to-black/[0.01] border-b border-black/[0.03]">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${cartSubtotal >= 50 ? 'bg-[var(--color-brand)] text-white' : 'bg-black/5 text-black/40'}`}>
                                    <Icon icon={cartSubtotal >= 50 ? "solar:delivery-bold" : "solar:delivery-linear"} className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black">
                                    {cartSubtotal >= 50 ? (
                                        <span className="text-[var(--color-brand)]">Complimentary Shipping Unlocked</span>
                                    ) : (
                                        <span className="text-black/50">Spend <span className="text-black">${(50 - cartSubtotal).toFixed(2)}</span> more for free delivery</span>
                                    )}
                                </span>
                            </div>
                            <span className="text-[11px] font-black text-black/20 tracking-tighter">
                                {Math.round(Math.min((cartSubtotal / 50) * 100, 100))}%
                            </span>
                        </div>
                        <div className="h-1 w-full bg-black/[0.05] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[var(--color-brand)] transition-all duration-1000 ease-out rounded-full shadow-[0_0_12px_rgba(99,102,241,0.5)]"
                                style={{ width: `${Math.min((cartSubtotal / 50) * 100, 100)}%` }}
                            />
                        </div>
                    </div>
                )}

                {/* Items */}
                <div className="flex-1 overflow-y-auto pt-4 pb-8 px-8 custom-scrollbar">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20">
                            <div className="relative mb-10 animate-float">
                                <div className="w-32 h-32 bg-[var(--color-brand)]/5 rounded-[48px] rotate-12 flex items-center justify-center border border-[var(--color-brand)]/10">
                                    <Icon icon="solar:bag-heart-bold-duotone" className="w-16 h-16 text-[var(--color-brand)]/30" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-black/[0.03]">
                                    <Icon icon="solar:star-bold" className="w-6 h-6 text-yellow-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tighter">The bag awaits.</h3>
                            <p className="text-sm text-gray-400 max-w-[240px] mb-10 font-medium leading-relaxed">Discover masterpieces from our curated multi-vendor network.</p>
                            <Button variant="primary" onClick={closeCart} className="px-12 py-5 h-auto text-[11px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-xl shadow-[var(--color-brand)]/20">Explore Market</Button>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            {Object.entries(groupedItems).map(([id, group], gIndex) => (
                                <div key={id} className="animate-fade-in" style={{ animationDelay: `${gIndex * 150}ms` }}>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black">
                                            {group.vendor.name}
                                        </span>
                                        <div className="h-px flex-1 bg-black/[0.06]" />
                                    </div>
                                    <div className="space-y-3">
                                        {group.items.map((item, iIndex) => (
                                            <div key={item.key} className="p-4 bg-white/60 border border-white/40 rounded-[24px] flex gap-4 group/item animate-slide-in-up shadow-sm hover:shadow-md transition-all duration-300" style={{ animationDelay: `${(gIndex * 150) + (iIndex * 100)}ms` }}>
                                                <div className="w-20 h-20 rounded-[18px] bg-gray-100 overflow-hidden flex-shrink-0 border border-black/[0.03] shadow-sm relative">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover/item:scale-110" />
                                                </div>
                                                <div className="flex-1 flex flex-col justify-between py-0.5">
                                                    <div>
                                                        <div className="flex justify-between items-start gap-2 mb-1">
                                                            <h4 className="text-xs font-black text-black leading-tight line-clamp-2 uppercase tracking-tight group-hover/item:text-[var(--color-brand)] transition-colors duration-300">{item.name}</h4>
                                                            <button
                                                                onClick={() => removeFromCart(item.key)}
                                                                className="w-7 h-7 rounded-lg flex items-center justify-center text-black/20 hover:text-[var(--color-danger)] hover:bg-red-50 transition-all"
                                                            >
                                                                <Icon icon="solar:trash-bin-trash-bold" className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                        <div className="flex gap-2">
                                                            {item.variant && (
                                                                <span className="text-[8px] font-bold uppercase text-black/40 tracking-widest bg-black/[0.02] px-1.5 py-0.5 rounded-md border border-black/[0.03]">
                                                                    {item.variant.name}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-1.5 bg-white rounded-xl p-0.5 border border-black/[0.03] shadow-sm">
                                                            <button
                                                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                                                className="w-6 h-6 flex items-center justify-center hover:bg-gray-50 rounded-lg transition-all active:scale-90"
                                                            >
                                                                <Icon icon="solar:minus-bold" className="w-3 h-3" />
                                                            </button>
                                                            <span className="text-[10px] font-black w-4 text-center">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                                                className="w-6 h-6 flex items-center justify-center hover:bg-gray-50 rounded-lg transition-all active:scale-90"
                                                            >
                                                                <Icon icon="solar:plus-bold" className="w-3 h-3" />
                                                            </button>
                                                        </div>
                                                        <p className="font-black text-sm tracking-tighter text-black">${(item.price * item.quantity).toFixed(2)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-black/[0.05] bg-white/80 backdrop-blur-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
                        <div className="space-y-2 mb-6">
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
                                <p>Subtotal</p>
                                <p className="text-black">${cartSubtotal.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
                                <p>Shipping</p>
                                <p className={cartShipping === 0 ? 'text-[var(--color-brand)] font-black' : 'text-black'}>
                                    {cartShipping === 0 ? 'FREE' : `$${cartShipping.toFixed(2)}`}
                                </p>
                            </div>
                            <div className="flex items-center justify-between pt-4 mt-2 border-t border-black/[0.03]">
                                <p className="text-[11px] font-black uppercase text-black tracking-[0.1em]">Total Due</p>
                                <p className="text-2xl font-black text-black tracking-tighter">${cartTotal.toFixed(2)}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Link to="/cart" onClick={closeCart} className="w-full">
                                <Button className="w-full h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] bg-black text-white hover:bg-black/90 transition-all duration-300 shadow-sm">
                                    View Bag
                                </Button>
                            </Link>
                            <Link to="/checkout" onClick={closeCart} className="w-full">
                                <Button variant="primary" className="w-full h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 group/check shadow-lg shadow-[var(--color-brand)]/20 hover:scale-[1.02] active:scale-95">
                                    Checkout
                                    <Icon icon="solar:shield-check-bold" className="w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                        <p className="mt-4 text-center text-[8px] font-black uppercase tracking-[0.3em] text-black/20">
                            Secure Checkout • Multi-Vendor Artisan Hub
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MiniCart;
