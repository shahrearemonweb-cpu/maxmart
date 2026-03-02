import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Footer, Button } from '../components';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    const {
        items,
        removeFromCart,
        updateQuantity,
        cartSubtotal,
        cartShipping,
        cartTotal,
        cartTax,
        isLoading,
        clearCart
    } = useCart();
    const [couponCode, setCouponCode] = useState('');
    const [couponApplied, setCouponApplied] = useState(false);
    const [couponError, setCouponError] = useState('');
    const navigate = useNavigate();

    const discount = couponApplied ? cartSubtotal * 0.1 : 0;
    const finalTotal = cartTotal - discount;
    const freeShippingThreshold = 50;
    const progressToFreeShipping = Math.min((cartSubtotal / freeShippingThreshold) * 100, 100);

    const handleApplyCoupon = () => {
        if (couponCode.toUpperCase() === 'NEXMART10') {
            setCouponApplied(true);
            setCouponError('');
        } else {
            setCouponError('Invalid coupon code. Try NEXMART10');
        }
    };

    // Group items by vendor
    const grouped = items.reduce((acc, item) => {
        const vendor = item.vendor?.name || 'Unknown Vendor';
        if (!acc[vendor]) acc[vendor] = [];
        acc[vendor].push(item);
        return acc;
    }, {});

    const upsells = [
        { id: 12, name: 'Silk Sleep Mask Premium', slug: 'silk-sleep-mask', vendor: { name: 'WellnessHub', slug: 'wellnesshub' }, price: 24.99, originalPrice: null, rating: 4.8, reviewCount: 345, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop', stock: 60 },
        { id: 10, name: 'Bamboo Cutting Board Set', slug: 'bamboo-cutting-board-set', vendor: { name: 'HomeArtisan', slug: 'homeartisan' }, price: 34.99, originalPrice: 49.99, rating: 4.5, reviewCount: 189, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', stock: 40 },
    ];

    if (items.length === 0) {
        return (
            <>
                <Header />
                <main className="min-h-screen pt-16 md:pt-20 flex items-center justify-center bg-[var(--color-surface)]">
                    <div className="container">
                        <div className="max-w-xl mx-auto text-center py-24 bg-white rounded-[48px] shadow-3xl border border-gray-100 flex flex-col items-center px-12">
                            <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center mb-10 relative">
                                <div className="absolute inset-0 bg-[var(--color-brand)]/5 rounded-full animate-ping"></div>
                                <Icon icon="solar:bag-heart-broken" className="w-20 h-20 text-gray-200 relative z-10" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black mb-6 text-black tracking-tighter">Your Bag is Empty</h1>
                            <p className="text-[var(--color-text-muted)] mb-12 text-lg font-bold leading-relaxed">
                                Curate your world with premium artifacts. Your next masterpiece starts here.
                            </p>
                            <Button variant="primary" size="lg" className="h-16 px-12 rounded-[24px] shadow-2xl transition-all hover:scale-105 active:scale-95" onClick={() => navigate('/shop')}>
                                Explore Collections
                            </Button>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen pt-16 md:pt-20">
                <div className="bg-white border-b border-[var(--color-border)]">
                    <div className="container py-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-4xl md:text-6xl font-black text-black tracking-tighter">Shopping Bag</h1>
                                <div className="flex items-center gap-3 mt-4">
                                    <div className="px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                                        {items.length} Artifacts
                                    </div>
                                    <span className="text-gray-300">/</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-text-muted)]">Verified Secure Archive</span>
                                </div>
                            </div>
                            <button onClick={clearCart} className="text-[10px] font-black text-[var(--color-danger)] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">
                                Reset Bag
                            </button>
                        </div>
                    </div>
                </div>

                <div className="container py-8">
                    {/* Free Shipping Progress */}
                    {cartSubtotal < freeShippingThreshold && (
                        <div className="p-8 mb-8 bg-black rounded-[32px] text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand)] opacity-20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                                        <Icon icon="solar:delivery-bold" className="w-7 h-7 text-[var(--color-brand)]" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white/90">
                                            Invest <span className="text-[var(--color-brand)] text-lg font-black tracking-tight">${(freeShippingThreshold - cartSubtotal).toFixed(2)}</span> more
                                        </p>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Unlock Complimentary Global Transport</p>
                                    </div>
                                </div>
                                <div className="flex-1 max-w-sm">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Efficiency</span>
                                        <span className="text-[10px] font-black tracking-widest">{Math.round(progressToFreeShipping)}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[var(--color-brand)] rounded-full transition-all duration-1000"
                                            style={{ width: `${progressToFreeShipping}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-6">
                            {Object.entries(grouped).map(([vendorName, vendorItems]) => (
                                <div key={vendorName} className="bg-white rounded-[32px] border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                    {/* Vendor Header */}
                                    <div className="flex items-center gap-4 px-6 py-5 bg-gray-50/50 border-b border-gray-100">
                                        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-black text-lg">
                                            {vendorName[0]}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Curated By</p>
                                            <span className="font-bold text-black text-sm">{vendorName}</span>
                                        </div>
                                        <Link to={`/store/${vendorItems[0]?.vendor?.slug || vendorName.toLowerCase()}`} className="ml-auto w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                                            <Icon icon="solar:arrow-right-linear" className="w-5 h-5" />
                                        </Link>
                                    </div>

                                    {/* Items */}
                                    <div className="divide-y divide-[var(--color-border)]">
                                        {vendorItems.map(item => (
                                            <div key={item.key} className="p-6 flex gap-6 group">
                                                <Link to={`/product/${item.slug}`} className="block w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100 shadow-inner">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                </Link>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-4">
                                                        <Link to={`/product/${item.slug}`}>
                                                            <h3 className="font-bold text-base leading-tight text-black hover:text-[var(--color-brand)] transition-colors line-clamp-2 uppercase tracking-wide">
                                                                {item.name}
                                                            </h3>
                                                        </Link>
                                                        <button
                                                            onClick={() => removeFromCart(item.key)}
                                                            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/5 transition-all"
                                                        >
                                                            <Icon icon="solar:close-circle-linear" className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                    {item.variant && (
                                                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                                                            {Object.entries(item.variant).map(([k, v]) => `${k}: ${v}`).join(' · ')}
                                                        </p>
                                                    )}
                                                    <div className="flex items-center justify-between mt-6">
                                                        {/* Quantity */}
                                                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                                                            <button
                                                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                                                className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-black"
                                                            ><Icon icon="solar:minus-bold" className="w-3 h-3" /></button>
                                                            <span className="w-10 text-center text-sm font-black tabular-nums">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                                                className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-black"
                                                            ><Icon icon="solar:add-bold" className="w-3 h-3" /></button>
                                                        </div>
                                                        <span className="font-black text-lg text-black tracking-tight">
                                                            ${(item.price * item.quantity).toFixed(2)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {/* Coupon Code */}
                            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-black mb-4 flex items-center gap-3">
                                    <Icon icon="solar:ticket-bold-duotone" className="w-5 h-5 text-[var(--color-brand)]" />
                                    Privilege Codes
                                </h3>
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={couponCode}
                                        onChange={e => { setCouponCode(e.target.value); setCouponError(''); }}
                                        placeholder="Archival key..."
                                        className={`input flex-1 h-14 bg-gray-50 border-gray-100 focus:bg-white rounded-2xl font-bold uppercase placeholder:lowercase ${couponError ? 'border-red-500' : ''} ${couponApplied ? 'border-emerald-500' : ''}`}
                                        disabled={couponApplied}
                                    />
                                    <Button
                                        variant={couponApplied ? 'ghost' : 'secondary'}
                                        onClick={handleApplyCoupon}
                                        disabled={couponApplied || !couponCode}
                                        className="h-14 px-8 rounded-2xl font-black uppercase tracking-widest text-[10px]"
                                    >
                                        {couponApplied ? <Icon icon="solar:check-read-bold" className="w-5 h-5 text-emerald-500" /> : 'Deploy'}
                                    </Button>
                                </div>
                                {couponError && <p className="text-[10px] font-black uppercase tracking-widest text-red-500 mt-3 ml-2">{couponError}</p>}
                                {couponApplied && <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mt-3 ml-2">Legacy Discount Activated</p>}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="p-10 sticky top-24 bg-black text-white rounded-[48px] shadow-3xl relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
                                <h2 className="font-black text-[10px] uppercase tracking-[0.3em] text-white/40 mb-10 flex items-center gap-3">
                                    <Icon icon="solar:wallet-bold" className="w-5 h-5 text-[var(--color-brand)]" />
                                    Manifest
                                </h2>
                                <div className="space-y-6 mb-10">
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Base Value</span>
                                        <span className="font-black tabular-nums tracking-tight">${cartSubtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Duties</span>
                                        <span className="font-black tabular-nums tracking-tight">${cartTax.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Logistics</span>
                                        <span className={`font-black uppercase tracking-widest text-[10px] ${cartShipping === 0 ? 'text-emerald-400' : 'text-white'}`}>
                                            {cartShipping === 0 ? 'Complimentary' : `$${cartShipping.toFixed(2)}`}
                                        </span>
                                    </div>
                                    {couponApplied && (
                                        <div className="flex justify-between text-[10px] font-black p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400">
                                            <span className="uppercase tracking-widest">Legacy Key (-10%)</span>
                                            <span className="tabular-nums">-${discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="h-px bg-white/10 my-8" />
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-1">Final Settlement</span>
                                        <span className="font-black text-4xl text-white tracking-tighter tabular-nums">${finalTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <Button variant="primary" size="lg" className="w-full h-18 rounded-[24px] shadow-2xl bg-white text-black hover:bg-[var(--color-brand)] hover:text-white border-none transition-all duration-500 group" onClick={() => navigate('/checkout')}>
                                        <div className="flex items-center justify-center gap-4">
                                            <span className="font-black uppercase tracking-widest text-xs">Execute Checkout</span>
                                            <Icon icon="solar:shield-keyhole-bold" className="w-5 h-5 transition-transform group-hover:scale-125" />
                                        </div>
                                    </Button>
                                    <Button variant="ghost" size="lg" className="w-full font-black uppercase tracking-widest text-[9px] text-white/40 hover:text-white" onClick={() => navigate('/shop')}>
                                        <Icon icon="solar:undo-left-bold" className="w-3 h-3 mr-2" /> Continue Curating
                                    </Button>
                                </div>

                                {/* Trust */}
                                <div className="mt-10 pt-10 border-t border-white/5 space-y-4">
                                    {[
                                        { icon: 'solar:lock-bold', text: 'End-to-End Encryption' },
                                        { icon: 'solar:refresh-bold', text: '30-Day Archival Returns' },
                                        { icon: 'solar:transmission-bold', text: 'Priority Global Track' }
                                    ].map(line => (
                                        <div key={line.text} className="flex items-center gap-3">
                                            <Icon icon={line.icon} className="w-4 h-4 text-white/20" />
                                            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">{line.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <section className="mt-24">
                        <div className="flex items-center gap-4 mb-10">
                            <h2 className="text-2xl font-black tracking-tighter uppercase">Community Acquisitions</h2>
                            <div className="h-px bg-gray-100 flex-1"></div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {upsells.map(p => (
                                <Link key={p.id} to={`/product/${p.slug}`} className="group">
                                    <div className="aspect-square rounded-[32px] overflow-hidden mb-6 bg-gray-50 border border-gray-100 shadow-sm relative">
                                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl">
                                                <Icon icon="solar:eye-bold" className="w-5 h-5 text-black" />
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{p.vendor.name}</p>
                                    <p className="text-sm font-bold text-black group-hover:text-[var(--color-brand)] transition-colors line-clamp-1 mb-2 tracking-tight">{p.name}</p>
                                    <p className="font-black text-black tracking-tight">${p.price}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default CartPage;
