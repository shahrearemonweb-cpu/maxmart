import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Footer, ProductCard, QuickViewModal, ProductCardSkeleton, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors, products as mockProducts } from '../data/mockData';

// Sample product data
const sampleProducts = [
    {
        id: 1,
        name: 'Premium Wireless Headphones with ANC',
        slug: 'premium-wireless-headphones-anc',
        vendor: { name: 'TechStore', slug: 'techstore' },
        price: 249.99,
        originalPrice: 349.99,
        rating: 4.8,
        reviewCount: 1247,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        stock: 15,
    },
    {
        id: 2,
        name: 'Smart Watch Pro - Titanium Edition',
        slug: 'smart-watch-pro-titanium',
        vendor: { name: 'GadgetWorld', slug: 'gadgetworld' },
        price: 599.00,
        originalPrice: 699.00,
        rating: 4.9,
        reviewCount: 856,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        stock: 8,
    },
    {
        id: 3,
        name: 'Minimalist Leather Wallet',
        slug: 'minimalist-leather-wallet',
        vendor: { name: 'LeatherCraft', slug: 'leathercraft' },
        price: 79.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 432,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
        stock: 25,
    },
    {
        id: 4,
        name: 'Organic Cotton T-Shirt Pack',
        slug: 'organic-cotton-tshirt-pack',
        vendor: { name: 'EcoWear', slug: 'ecowear' },
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.6,
        reviewCount: 218,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        stock: 3,
    },
    {
        id: 5,
        name: 'Ceramic Pour-Over Coffee Set',
        slug: 'ceramic-pour-over-coffee-set',
        vendor: { name: 'HomeArtisan', slug: 'homeartisan' },
        price: 89.00,
        originalPrice: 119.00,
        rating: 4.9,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        stock: 12,
    },
    {
        id: 6,
        name: 'Mechanical Keyboard - Cherry MX',
        slug: 'mechanical-keyboard-cherry-mx',
        vendor: { name: 'KeyTech', slug: 'keytech' },
        price: 179.99,
        originalPrice: null,
        rating: 4.8,
        reviewCount: 934,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
        stock: 20,
    },
    {
        id: 7,
        name: 'Vintage Polaroid Camera',
        slug: 'vintage-polaroid-camera',
        vendor: { name: 'RetroTech', slug: 'retrotech' },
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.5,
        reviewCount: 287,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
        stock: 7,
    },
    {
        id: 8,
        name: 'Aromatherapy Diffuser Set',
        slug: 'aromatherapy-diffuser-set',
        vendor: { name: 'WellnessHub', slug: 'wellnesshub' },
        price: 64.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 521,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
        stock: 30,
    },
];

// Categories data
const categories = [
    { name: 'Electronics', icon: 'solar:iphone-linear', slug: 'electronics' },
    { name: 'Fashion', icon: 'solar:t-shirt-linear', slug: 'fashion' },
    { name: 'Home & Living', icon: 'solar:home-2-linear', slug: 'home-living' },
    { name: 'Beauty', icon: 'solar:magic-stick-3-linear', slug: 'beauty' },
    { name: 'Sports', icon: 'solar:basketball-linear', slug: 'sports' },
    { name: 'Books', icon: 'solar:notebook-linear', slug: 'books' },
    { name: 'Toys', icon: 'solar:gamepad-linear', slug: 'toys' },
    { name: 'Food', icon: 'solar:cup-hot-linear', slug: 'food' },
];

// Flash sale data
const flashSaleProducts = sampleProducts.slice(0, 4);

// Vendor spotlight data
// Use centralized vendor data for spotlight
const featuredVendorsList = vendors.slice(0, 4).map((v, i) => ({
    id: i + 1,
    name: v.name,
    slug: v.slug,
    tagline: v.tagline,
    rating: v.rating,
    products: 120 + (i * 45), // Mock count
    image: v.banner
}));

const HeroSlider = () => {
    const [sliders, setSliders] = useState([]);
    const [current, setCurrent] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/active-sliders')
            .then(res => {
                setSliders(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (sliders.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % sliders.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [sliders]);

    if (loading) return (
        <div className="h-[60vh] md:h-[80vh] bg-gray-50 animate-pulse rounded-3xl m-4" />
    );

    if (sliders.length === 0) return null;

    return (
        <section className="relative h-[60vh] md:h-[80vh] overflow-hidden group">
            {/* Slides */}
            {sliders.map((slider, index) => (
                <div
                    key={slider.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'}`}
                >
                    {/* Background Image with Parallax Effect */}
                    <div className="absolute inset-0 overflow-hidden">
                        <img
                            src={slider.image}
                            alt={slider.title}
                            className={`w-full h-full object-cover transition-transform duration-[5s] ease-linear ${index === current ? 'scale-110' : 'scale-100'}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="container relative h-full flex items-center">
                        <div className={`max-w-2xl pl-4 md:pl-16 transition-all duration-1000 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                            <span className="inline-block px-4 py-1.5 bg-[var(--color-brand)]/20 backdrop-blur-md border border-[var(--color-brand)]/30 text-[var(--color-brand)] text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-6">
                                Featured Collection
                            </span>
                            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6">
                                {slider.title.split(' ').map((word, i) => (
                                    <span key={i} className="block">{word}</span>
                                ))}
                            </h1>
                            <p className="text-lg md:text-xl text-white/70 font-medium mb-10 max-w-lg">
                                {slider.subtitle}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {slider.button_text && (
                                    <Link
                                        to={slider.button_link || '#'}
                                        className="btn btn-primary h-auto px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] group"
                                    >
                                        <span className="relative z-10">{slider.button_text}</span>
                                        <Icon icon="solar:arrow-right-up-bold" className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </Link>
                                ) || (
                                        <Link
                                            to="/shop"
                                            className="btn btn-secondary bg-white h-auto px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] border-none"
                                        >
                                            Explore Now
                                        </Link>
                                    )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Dots */}
            {sliders.length > 1 && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                    {sliders.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-1 transition-all duration-500 rounded-full ${i === current ? 'w-12 bg-white' : 'w-4 bg-white/30 hover:bg-white/50'}`}
                        />
                    ))}
                </div>
            )}

            {/* Side Controls */}
            {sliders.length > 1 && (
                <>
                    <button
                        onClick={() => setCurrent(prev => (prev - 1 + sliders.length) % sliders.length)}
                        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-black/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-[var(--color-brand)] hover:border-[var(--color-brand)] z-30"
                    >
                        <Icon icon="solar:alt-arrow-left-linear" className="w-6 h-6" />
                    </button>
                    <button
                        onClick={() => setCurrent(prev => (prev + 1) % sliders.length)}
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 bg-black/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-[var(--color-brand)] hover:border-[var(--color-brand)] z-30"
                    >
                        <Icon icon="solar:alt-arrow-right-linear" className="w-6 h-6" />
                    </button>
                </>
            )}
        </section>
    );
};

const Home = () => {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 15 });
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [flashProducts, setFlashProducts] = useState([]);
    const [featuredVendors, setFeaturedVendors] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadingVendors, setLoadingVendors] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [featuredRes, flashRes, vendorsRes] = await Promise.all([
                    axios.get('/api/products/featured'),
                    axios.get('/api/products?page=1'),
                    axios.get('/api/vendors/featured')
                ]);
                setFeaturedProducts(featuredRes.data);
                setFlashProducts(flashRes.data.data.slice(0, 4));
                setFeaturedVendors(vendorsRes.data);
                setLoadingProducts(false);
                setLoadingVendors(false);
            } catch (error) {
                console.error('Failed to fetch home data:', error);
                setLoadingProducts(false);
                setLoadingVendors(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="bg-[var(--color-surface)]">
            <Header />

            <main className="min-h-screen pt-20 md:pt-24">
                <HeroSlider />

                {/* Trending Marquee */}
                <div className="bg-black py-4 overflow-hidden whitespace-nowrap border-y border-white/5 relative">
                    <div className="flex animate-marquee gap-12 items-center">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex gap-12 items-center">
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">New Season Drops Incoming</span>
                                <Icon icon="solar:star-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Global Artisan Shipping Enabled</span>
                                <Icon icon="solar:crown-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Exclusive Member Archives Open</span>
                                <Icon icon="solar:medal-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Categories Overhaul */}
                <section className="py-32 bg-white">
                    <div className="container">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                            <div>
                                <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-black leading-none">Archives</h2>
                                <p className="text-gray-400 font-black tracking-[0.3em] uppercase text-[10px]">Filtering by architectural taxonomy</p>
                            </div>
                            <Link to="/categories" className="group flex items-center gap-4 px-8 py-4 bg-gray-50 rounded-[24px] text-[11px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-500">
                                View Full Index
                                <Icon icon="solar:arrow-right-up-bold" className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {categories.map((category, index) => (
                                <Link
                                    key={category.slug}
                                    to={`/category/${category.slug}`}
                                    className="group relative h-48 rounded-[32px] overflow-hidden bg-gray-50 flex items-center justify-center transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-gray-100"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-gray-200/50 group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="relative z-10 flex flex-col items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                                            <Icon icon={category.icon} className="w-8 h-8 text-black group-hover:text-[var(--color-brand)] transition-colors" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">
                                            {category.name}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Flash Sale Overhaul */}
                <section className="py-24 bg-[var(--color-surface-dark)] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand)] blur-[150px] rounded-full" />
                    </div>
                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center gap-10 mb-16 px-8 py-10 glass rounded-[40px]">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-3xl bg-[var(--color-brand)] flex items-center justify-center shadow-2xl shadow-[var(--color-brand)]/40 animate-pulse">
                                    <Icon icon="solar:bolt-bold" className="w-10 h-10 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-4xl font-black tracking-tighter mb-1">EQUINOX DEALS</h2>
                                    <p className="text-[var(--color-brand-light)] font-black uppercase tracking-[0.3em] text-[10px]">Exclusivity expires in:</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                {[
                                    { label: 'Hours', val: timeLeft.hours },
                                    { divider: true },
                                    { label: 'Minutes', val: timeLeft.minutes },
                                    { divider: true },
                                    { label: 'Seconds', val: timeLeft.seconds }
                                ].map((t, i) => (
                                    t.divider ? (
                                        <div key={i} className="text-3xl font-black text-white/20">:</div>
                                    ) : (
                                        <div key={i} className="flex flex-col items-center">
                                            <div className="text-5xl font-black tabular-nums tracking-tighter text-white">
                                                {String(t.val).padStart(2, '0')}
                                            </div>
                                            <span className="text-[10px] uppercase font-black tracking-widest text-white/40 mt-1">{t.label}</span>
                                        </div>
                                    )
                                ))}
                            </div>
                            <Link to="/shop?sale=true" className="md:ml-auto group flex items-center gap-4 px-8 h-14 bg-white text-black rounded-2xl text-[13px] font-black uppercase tracking-widest hover:bg-[var(--color-brand)] hover:text-white transition-all duration-500">
                                Explore All
                                <Icon icon="solar:round-alt-arrow-right-bold" className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {loadingProducts ? (
                                [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
                            ) : flashProducts.length > 0 ? (
                                flashProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            ) : (
                                flashSaleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            )}
                        </div>
                    </div>
                </section>

                {/* Featured Products */}
                <section className="py-16">
                    <div className="container">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold">Staff Picks</h2>
                            <Link to="/products" className="text-[var(--color-brand)] font-medium hover:underline">
                                View All →
                            </Link>
                        </div>
                        <div className="grid-products">
                            {loadingProducts ? (
                                [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
                            ) : featuredProducts.length > 0 ? (
                                featuredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            ) : (
                                sampleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            )}
                        </div>
                    </div>
                </section>

                {/* Brand Showcase */}
                <section className="py-12 bg-white">
                    <div className="container">
                        <h2 className="text-2xl font-bold text-center mb-8">Trusted Brands</h2>
                        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
                            {['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas', 'Puma'].map((brand) => (
                                <div
                                    key={brand}
                                    className="grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
                                >
                                    <div className="w-32 h-12 flex items-center justify-center text-[var(--color-text-muted)] font-bold text-lg">
                                        {brand}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Vendor Spotlight */}
                <section className="py-32 bg-white relative overflow-hidden">
                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                            <div className="max-w-2xl">
                                <Badge variant="outline" className="mb-6 border-black/10 text-black/40 px-6 py-2 rounded-full uppercase tracking-[0.4em] text-[10px] font-black">
                                    Trusted Partners
                                </Badge>
                                <h2 className="text-5xl md:text-7xl font-black text-black tracking-tighter leading-none">
                                    Vetted <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-black">Artisans.</span>
                                </h2>
                            </div>
                            <Link to="/vendors" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-black hover:opacity-60 transition-all">
                                View Full Archive
                                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                                    <Icon icon="solar:alt-arrow-right-linear" className="w-4 h-4" />
                                </div>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {loadingVendors ? (
                                [...Array(4)].map((_, i) => (
                                    <div key={i} className="h-[400px] bg-gray-50 rounded-[48px] animate-pulse" />
                                ))
                            ) : (featuredVendors.length > 0 ? featuredVendors : featuredVendorsList).map((vendor) => (
                                <Link
                                    key={vendor.id}
                                    to={`/store/${vendor.slug}`}
                                    className="group relative h-[400px] rounded-[48px] overflow-hidden bg-gray-100 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    <img
                                        src={vendor.banner || vendor.image}
                                        alt={vendor.shop_name || vendor.name}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                    <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                        <div className="mb-4">
                                            <Badge className="bg-white/20 backdrop-blur-md text-white border-none py-1 px-3 text-[9px] font-black uppercase tracking-widest">
                                                {vendor.products_count || vendor.products || 0} Artifacts
                                            </Badge>
                                        </div>
                                        <h3 className="text-3xl font-black text-white tracking-tighter mb-2 leading-none">
                                            {vendor.shop_name || vendor.name}
                                        </h3>
                                        <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-6">
                                            {vendor.tagline || 'Premium Artisan'}
                                        </p>
                                        <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-white border-b border-white/40 pb-1">Enter Atelier</span>
                                            <div className="flex items-center gap-1">
                                                <Icon icon="solar:star-bold" className="w-3 h-3 text-[var(--color-brand)]" />
                                                <span className="text-[10px] font-black text-white">{vendor.rating || 5.0}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Value Propositions - Premium Icons */}
                <section className="py-32 bg-white">
                    <div className="container">
                        <div className="grid md:grid-cols-4 gap-16">
                            {[
                                { icon: 'solar:delivery-bold-duotone', title: 'Global Expedition', desc: 'Complimentary shipping on selections over $150', color: 'text-blue-500', bg: 'bg-blue-500/5' },
                                { icon: 'solar:shield-check-bold-duotone', title: 'Immutable Security', desc: '256-bit AES encrypted financial gateways', color: 'text-emerald-500', bg: 'bg-emerald-500/5' },
                                { icon: 'solar:refresh-square-bold-duotone', title: 'Seamless Returns', desc: '45-day window for complete peace of mind', color: 'text-violet-500', bg: 'bg-violet-500/5' },
                                { icon: 'solar:headphones-round-bold-duotone', title: 'Artisan Support', desc: 'Direct dialogue with our concierge team 24/7', color: 'text-amber-500', bg: 'bg-amber-500/5' },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center text-center group"
                                >
                                    <div className={`w-24 h-24 rounded-[32px] ${item.bg} flex items-center justify-center mb-8 group-hover:rotate-6 group-hover:scale-110 transition-all duration-700`}>
                                        <Icon icon={item.icon} className={`w-12 h-12 ${item.color}`} />
                                    </div>
                                    <h3 className="text-xl font-black mb-3 text-[var(--color-text-primary)] tracking-tight">{item.title}</h3>
                                    <p className="text-sm font-bold text-[var(--color-text-muted)] leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter CTA - Cinematic Refinement */}
                <section className="py-24 px-6">
                    <div className="container max-w-6xl py-20 bg-[var(--color-brand)] relative rounded-[60px] overflow-hidden text-center shadow-2xl shadow-[var(--color-brand)]/40">
                        {/* Mesh background for CTA */}
                        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent pointer-events-none" />
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-8 block">Join the NexMart Elite</span>
                            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-[-0.03em] leading-tight">
                                Curated Luxury, <br /> Delivered Weekly.
                            </h2>
                            <p className="text-white/70 text-lg font-medium mb-12 leading-relaxed">
                                Subscribe to receive exclusive first looks at upcoming collections, artisan spotlights, and members-only pricing.
                            </p>
                            <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto p-2 bg-white/10 backdrop-blur-xl rounded-[32px] border border-white/20">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 px-6 py-4 bg-transparent text-white placeholder-white/40 focus:outline-none font-bold"
                                />
                                <button className="px-10 py-4 bg-white text-black text-sm font-black uppercase tracking-widest rounded-[24px] hover:bg-black hover:text-white transition-all duration-500 shadow-xl">
                                    Join Now
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <QuickViewModal
                product={quickViewProduct}
                isOpen={!!quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </div>
    );
};

export default Home;
