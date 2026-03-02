import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';

const StarRating = ({ rating, size = 'md' }) => {
    const sz = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
                <Icon
                    key={star}
                    icon={star <= Math.round(rating) ? "solar:star-bold" : "solar:star-linear"}
                    className={`${sz} ${star <= Math.round(rating) ? 'text-[#FBBF24]' : 'text-gray-200'}`}
                />
            ))}
        </div>
    );
};

const ProductDetail = () => {
    const { slug } = useParams();
    const [activeImage, setActiveImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [addedToCart, setAddedToCart] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/api/products/${slug}`);
                setProduct(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch product:', error);
                setProduct(null);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const vendor = product?.vendor;

    // Derived Data
    const discount = product?.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0;

    // Mock gallery if missing
    const gallery = product?.images?.length > 0 ? product.images : [product?.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&h=800&fit=crop'];

    // Mock colors if missing
    const colors = product?.colors || ['#1a1a1a', '#f5f5f5', '#4F46E5'];
    const colorNames = product?.colorNames || ['Standard', 'Matte', 'Edition'];

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product, quantity, { color: colorNames[selectedColor] });
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2500);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity, { color: colorNames[selectedColor] });
        navigate('/cart'); // or '/checkout' depending on routing
    };

    const ratingBreakdown = [
        { stars: 5, percent: 72 },
        { stars: 4, percent: 18 },
        { stars: 3, percent: 6 },
        { stars: 2, percent: 2 },
        { stars: 1, percent: 2 },
    ];

    if (loading || !product) {
        return (
            <div className="bg-white min-h-screen">
                <Header />
                <div className="container py-32 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-[var(--color-brand)] border-t-transparent animate-spin rounded-full mb-8"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">Calibrating Archive...</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            <Header />
            <main className="pt-16 md:pt-20">
                {/* Breadcrumb */}
                <div className="bg-white/80 backdrop-blur-md sticky top-16 z-20 border-b border-gray-100">
                    <div className="container py-4">
                        <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 overflow-x-auto whitespace-nowrap scrollbar-none">
                            <Link to="/" className="hover:text-black transition-colors">Archive</Link>
                            <Icon icon="solar:alt-arrow-right-linear" className="w-2.5 h-2.5" />
                            <Link to="/shop" className="hover:text-black transition-colors">Vault</Link>
                            <Icon icon="solar:alt-arrow-right-linear" className="w-2.5 h-2.5" />
                            <Link to={`/store/${vendor?.slug}`} className="hover:text-black transition-colors">{vendor?.shop_name || vendor?.name}</Link>
                            <Icon icon="solar:alt-arrow-right-linear" className="w-2.5 h-2.5" />
                            <span className="text-black">{product.name}</span>
                        </div>
                    </div>
                </div>

                <div className="container py-12">
                    {/* Product Top Section */}
                    <div className="grid lg:grid-cols-2 gap-16 mb-24">
                        {/* Image Gallery */}
                        <div className="flex flex-col-reverse md:flex-row gap-8">
                            {/* Thumbnails */}
                            <div className="flex md:flex-col gap-4 w-full md:w-28 flex-shrink-0 overflow-x-auto md:overflow-y-auto scrollbar-none">
                                {gallery.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`aspect-square w-24 md:w-full rounded-[24px] overflow-hidden border-2 transition-all duration-500 flex-shrink-0 ${activeImage === i ? 'border-black shadow-2xl scale-105' : 'border-transparent bg-gray-50 opacity-50 hover:opacity-100'}`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            {/* Main Image */}
                            <div className="flex-1 aspect-square rounded-[48px] overflow-hidden bg-gray-50 relative group shadow-3xl">
                                <img
                                    src={gallery[activeImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                                />
                                {/* Glassmorphic Badges */}
                                <div className="absolute top-8 left-8 flex flex-col gap-3">
                                    {discount > 0 && (
                                        <div className="bg-black text-white text-[10px] font-black tracking-widest uppercase px-6 py-3 rounded-full shadow-2xl">
                                            Reduced Archive -{discount}%
                                        </div>
                                    )}
                                    <div className="backdrop-blur-xl bg-white/20 border border-white/40 text-black text-[10px] font-black tracking-widest uppercase px-6 py-3 rounded-full shadow-2xl">
                                        Certified Authentic
                                    </div>
                                </div>
                                {/* Wishlist */}
                                <button
                                    onClick={() => setIsWishlisted(!isWishlisted)}
                                    className={`absolute top-8 right-8 w-16 h-16 rounded-[24px] shadow-2xl flex items-center justify-center transition-all duration-500 ${isWishlisted ? 'bg-black text-[var(--color-brand)]' : 'bg-white/40 backdrop-blur-xl border border-white/40 text-black hover:bg-black hover:text-white'}`}
                                >
                                    <Icon icon={isWishlisted ? "solar:heart-bold" : "solar:heart-linear"} className="w-8 h-8" />
                                </button>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex flex-col">
                            <div className="mb-4">
                                <Badge variant="brand" className="bg-black text-white px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-full">{product.brand || 'Unbranded'}</Badge>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-black mb-8 leading-[0.9] tracking-tighter lowercase">
                                {product.name}<span className="text-[var(--color-brand)]">.</span>
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-8 mb-10">
                                <div className="flex items-center gap-3 bg-gray-50 px-5 py-2.5 rounded-2xl border border-gray-100">
                                    <StarRating rating={product?.rating || 5} size="lg" />
                                    <span className="font-black text-black text-sm">{product?.rating || 5}</span>
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                    {(product?.review_count || product?.reviewCount || 0).toLocaleString()} Peer Revisions
                                </span>
                                <div className="ml-auto flex items-center gap-3">
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]"></div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                                        Vault Status: {(product?.stock || product?.total_stock) > 0 ? 'Liquid' : 'Solid'}
                                    </span>
                                </div>
                            </div>

                            {/* Price Architecture */}
                            <div className="mb-12 p-12 bg-black rounded-[48px] text-white shadow-3xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-80 h-80 bg-[var(--color-brand)] opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 transition-all duration-1000 group-hover:scale-150"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 mb-8 opacity-40">
                                        <Icon icon="solar:dollar-minimalistic-bold-duotone" className="w-5 h-5" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Investment Valuation</span>
                                    </div>
                                    <div className="flex items-baseline gap-8 mb-8">
                                        <span className="text-7xl font-black tracking-tighter">
                                            ${Number(product.price || 0).toFixed(2)}
                                        </span>
                                        {(product.original_price || product.originalPrice) && (
                                            <span className="text-3xl text-white/20 line-through font-bold">
                                                ${Number(product.original_price || product.originalPrice).toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-emerald-400/80">
                                        <Icon icon="solar:delivery-bold-duotone" className="w-6 h-6" />
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Complimentary Global Acquisition Protocol</p>
                                    </div>
                                </div>
                            </div>

                            {/* Selection Logic */}
                            <div className="flex flex-col sm:flex-row gap-10 mb-12">
                                <div className="flex-1">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4">Variant Selection</p>
                                    <div className="flex gap-4">
                                        {colors.map((color, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setSelectedColor(i)}
                                                className={`w-12 h-12 rounded-[18px] border-4 transition-all duration-500 scale-100 active:scale-90 ${selectedColor === i ? 'border-black shadow-xl ring-8 ring-100' : 'border-transparent hover:border-gray-200'}`}
                                                style={{ backgroundColor: color }}
                                                title={colorNames[i]}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="w-full sm:w-48">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4">Quantity</p>
                                    <div className="flex items-center bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden p-1.5 h-12">
                                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:scale-105 active:scale-90 transition-all"><Icon icon="solar:minus-bold" className="w-3 h-3" /></button>
                                        <span className="flex-1 text-center font-black text-sm">{quantity}</span>
                                        <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:scale-105 active:scale-90 transition-all"><Icon icon="solar:add-bold" className="w-3 h-3" /></button>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-12">
                                <Button
                                    variant="primary"
                                    className="flex-1 h-20 rounded-[24px] shadow-xl shadow-[var(--color-brand)]/20 transition-all duration-700 scale-100 active:scale-95 text-[11px] font-black uppercase tracking-[0.3em] bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-light)] hover:shadow-2xl hover:-translate-y-1"
                                    onClick={handleBuyNow}
                                >
                                    <div className="flex items-center justify-center gap-4">
                                        <Icon icon="solar:bolt-bold-duotone" className="w-6 h-6" />
                                        Acquire Now
                                    </div>
                                </Button>
                                <Button
                                    variant={addedToCart ? 'ghost' : 'primary'}
                                    className={`flex-1 h-20 rounded-[24px] shadow-2xl transition-all duration-700 scale-100 active:scale-95 text-[11px] font-black uppercase tracking-[0.3em] ${addedToCart ? 'bg-emerald-500 text-white shadow-emerald-200' : 'bg-black text-white hover:bg-gray-900 border border-gray-800'}`}
                                    onClick={handleAddToCart}
                                >
                                    {addedToCart ? <div className="flex items-center justify-center gap-3"><Icon icon="solar:check-read-bold" className="w-6 h-6" /> Acquisition Secured</div> : <div className="flex items-center justify-center gap-4"><Icon icon="solar:cart-large-bold-duotone" className="w-6 h-6" /> Transfer to Vault</div>}
                                </Button>
                                <Button variant="ghost" className="h-20 w-20 flex-shrink-0 rounded-[24px] bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                                    <Icon icon="solar:share-bold-duotone" className="w-8 h-8" />
                                </Button>
                            </div>

                            {/* Vendor Nexus */}
                            <Link to={`/store/${vendor?.slug}`} className="flex items-center gap-6 p-8 rounded-[40px] bg-white border border-gray-100 hover:border-black hover:shadow-2xl transition-all duration-700 group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="w-20 h-20 rounded-[28px] bg-black flex items-center justify-center text-white font-black text-3xl shadow-2xl z-10 transition-transform duration-700 group-hover:rotate-6">
                                    {vendor?.avatar || (vendor?.shop_name || vendor?.name || 'V').charAt(0)}
                                </div>
                                <div className="flex-1 z-10">
                                    <div className="flex items-center gap-3 mb-2">
                                        <p className="font-black text-black uppercase tracking-widest text-sm">
                                            {vendor?.shop_name || vendor?.name}
                                        </p>
                                        <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg"><Icon icon="solar:verified-check-bold" className="w-3 h-3 text-white" /></div>
                                    </div>
                                    <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                        <div className="flex items-center gap-1.5"><Icon icon="solar:star-bold" className="w-3 h-3 text-amber-400" /> {vendor?.rating}</div>
                                        <span>•</span>
                                        <span>{vendor?.totalSales} Acquisitions</span>
                                    </div>
                                </div>
                                <Icon icon="solar:alt-arrow-right-linear" className="w-8 h-8 text-black group-hover:translate-x-2 transition-transform z-10" />
                            </Link>
                        </div>
                    </div>

                    {/* Architectural Tabs */}
                    <div className="border border-gray-100 rounded-[48px] overflow-hidden mb-24 bg-white shadow-sm">
                        <div className="flex border-b border-gray-100 overflow-x-auto bg-gray-50/30 p-2 gap-2">
                            {[
                                { id: 'description', label: 'Manifesto', icon: 'solar:document-text-bold-duotone' },
                                { id: 'specs', label: 'Architecture', icon: 'solar:tuning-bold-duotone' },
                                { id: 'reviews', label: 'Feedback', icon: 'solar:chat-round-dots-bold-duotone' },
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-10 py-6 text-[10px] font-black uppercase tracking-[0.3em] whitespace-nowrap transition-all rounded-[32px] flex items-center gap-4 ${activeTab === tab.id ? 'bg-black text-white shadow-2xl scale-105' : 'text-gray-400 hover:text-black hover:bg-white'}`}
                                >
                                    <Icon icon={tab.icon} className="w-5 h-5" />
                                    {tab.label}
                                    {tab.id === 'reviews' && <span className={`ml-2 w-6 h-6 rounded-full flex items-center justify-center text-[9px] ${activeTab === tab.id ? 'bg-white text-black' : 'bg-black text-white'}`}>{product?.review_count || product?.reviewCount || 0}</span>}
                                </button>
                            ))}
                        </div>

                        <div className="p-12">
                            <div className="animate-fade-in">
                                {activeTab === 'description' && (
                                    <div className="max-w-4xl text-lg font-bold text-gray-400 leading-[1.8] whitespace-pre-line italic">
                                        "{product.description || 'Manifesto not available for this artifact.'}"
                                    </div>
                                )}

                                {activeTab === 'specs' && (
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {(product.specs || [
                                            { name: 'Classification', value: 'High-Performance' },
                                            { name: 'Material Composition', value: 'Premium Alloy & Composites' },
                                            { name: 'Deployment', value: 'Immediate' }
                                        ]).map(spec => (
                                            <div key={spec.name} className="p-8 bg-gray-50 rounded-[32px] border border-black/5">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{spec.name}</p>
                                                <p className="text-sm font-black text-black">{spec.value}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="grid lg:grid-cols-3 gap-16">
                                        <div className="p-12 bg-black text-white rounded-[40px] shadow-3xl text-center flex flex-col justify-center">
                                            <div className="text-8xl font-black mb-6 tracking-tighter text-[var(--color-brand)]">{product?.rating || 5}</div>
                                            <div className="flex justify-center mb-6"><StarRating rating={product?.rating || 5} size="lg" /></div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Based on {(product?.review_count || product?.reviewCount || 0).toLocaleString()} Validated Revisions</p>
                                        </div>
                                        <div className="lg:col-span-2 space-y-8">
                                            {[
                                                { author: 'Alex M.', rating: 5, date: '2 weeks ago', text: 'The structural integrity of this artifact is beyond documented specs. Highly efficient deployment.' },
                                                { author: 'Sarah K.', rating: 5, date: '1 month ago', text: 'Optimal performance achieved within seconds of activation. The aesthetic alignment is perfect.' },
                                            ].map((r, i) => (
                                                <div key={i} className="p-10 bg-gray-50 rounded-[40px] border border-black/5">
                                                    <div className="flex items-center justify-between mb-6">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center font-black text-black shadow-lg">{r.author[0]}</div>
                                                            <div>
                                                                <p className="font-black text-sm uppercase tracking-widest leading-none mb-1">{r.author}</p>
                                                                <p className="text-[10px] font-bold text-gray-400">{r.date}</p>
                                                            </div>
                                                        </div>
                                                        <StarRating rating={r.rating} />
                                                    </div>
                                                    <p className="text-sm font-bold text-gray-400 leading-relaxed italic">"{r.text}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Recommendation Matrix */}
                    <section className="bg-gray-50 p-12 md:p-20 rounded-[60px] border border-gray-100">
                        <div className="flex items-center justify-between mb-16 px-4">
                            <div>
                                <h2 className="text-4xl font-black tracking-tighter text-black mb-2 lowercase">Synchronized Elements<span className="text-[var(--color-brand)]">.</span></h2>
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Discover complementary artifacts for your installation</p>
                            </div>
                            <Link to="/shop" className="h-14 px-10 border-2 border-black rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">Full Archive</Link>
                        </div>
                        <div className="grid-products">
                            {products.filter(p => p.slug !== slug).slice(0, 4).map(p => (
                                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                            ))}
                        </div>
                    </section>
                </div>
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

export default ProductDetail;
