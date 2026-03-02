import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge, ProductCardSkeleton } from '../components';
import { Icon } from '@iconify/react';
import { vendors as mockVendors, products as allMockProducts } from '../data/mockData';

const VendorStore = () => {
    const { slug } = useParams();
    const [activeTab, setActiveTab] = useState('products');
    const [following, setFollowing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [realVendor, setRealVendor] = useState(null);
    const [realProducts, setRealProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVendorData = async () => {
            setLoading(true);
            try {
                const [vendorRes, productsRes] = await Promise.all([
                    api.get(`/api/vendors/${slug}`),
                    api.get(`/api/products?vendor=${slug}`)
                ]);
                setRealVendor(vendorRes.data);
                setRealProducts(productsRes.data.data || []);
                console.log('Vendor Detail Loaded:', vendorRes.data);
                console.log('Vendor Products Loaded:', productsRes.data.data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch vendor data:', error);
                setLoading(false);
            }
        };

        fetchVendorData();
    }, [slug]);

    // Find vendor or default to first
    const vendor = useMemo(() => {
        if (realVendor) return realVendor;
        return mockVendors.find(v => v.slug === slug) || mockVendors[0];
    }, [realVendor, slug]);

    // Filter products for this vendor
    const vendorProducts = useMemo(() => {
        // Source of truth: Real data if vendor is loaded
        let items = realVendor ? [...realProducts] : allMockProducts.filter(p => p.vendorSlug === vendor?.slug);

        let filtered = [...items];

        if (searchQuery) {
            filtered = filtered.filter(p =>
                (p.name || p.shop_name || '').toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (sortBy === 'price_asc') return filtered.sort((a, b) => a.price - b.price);
        if (sortBy === 'price_desc') return filtered.sort((a, b) => b.price - a.price);
        return filtered; // Default newest (mock data order)
    }, [realVendor, realProducts, vendor, searchQuery, sortBy]);

    const stats = [
        { label: 'Trust Score', value: `${vendor?.rating || 5.0}/5.0`, icon: 'solar:medal-star-bold-duotone' },
        { label: 'Artifacts', value: vendor?.products_count || vendorProducts.length, icon: 'solar:box-minimalistic-bold-duotone' },
        { label: 'Followers', value: (vendor?.followers || 0).toLocaleString(), icon: 'solar:users-group-rounded-bold-duotone' },
        { label: 'Response', value: vendor?.responseTime || '1 hour', icon: 'solar:chat-round-dots-bold-duotone' },
    ];

    return (
        <div className="bg-white min-h-screen">
            <Header />

            <main className="pt-16 md:pt-20">
                {/* Cinematic Hero Section */}
                <div className="relative h-[40vh] md:h-[50vh] overflow-hidden group">
                    <img
                        src={vendor.banner || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop'}
                        alt={vendor.shop_name || vendor.name}
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                    {/* Floating Breadcrumb */}
                    <div className="absolute top-8 left-0 right-0 z-10">
                        <div className="container">
                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-white/60">
                                <Link to="/" className="hover:text-white transition-colors">Archive</Link>
                                <Icon icon="solar:alt-arrow-right-linear" className="w-2.5 h-2.5" />
                                <span className="text-white">Vendor Vault</span>
                                <Icon icon="solar:alt-arrow-right-linear" className="w-2.5 h-2.5" />
                                <span className="text-[var(--color-brand)]">{vendor.shop_name || vendor.name}</span>
                            </div>
                        </div>
                    </div>

                    {/* Integrated Identity Card */}
                    <div className="absolute -bottom-px left-0 right-0">
                        <div className="container">
                            <div className="bg-white rounded-t-[48px] p-8 md:p-12 shadow-3xl flex flex-col md:flex-row md:items-end justify-between gap-10 border-x border-t border-gray-100 relative">
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                                    <div className="relative">
                                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-[32px] bg-black flex items-center justify-center text-white text-5xl font-black shadow-2xl border-8 border-white -mt-24 md:-mt-32 relative z-20 overflow-hidden">
                                            {vendor.logo ? <img src={vendor.logo} alt={vendor.shop_name} className="w-full h-full object-cover" /> : (vendor.avatar || (vendor.shop_name || vendor.name).charAt(0))}
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-emerald-500 border-4 border-white z-30 flex items-center justify-center">
                                            <Icon icon="solar:verified-check-bold" className="w-5 h-5 text-white" />
                                        </div>
                                    </div>

                                    <div className="text-center md:text-left">
                                        <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                                            <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-black lowercase">
                                                {vendor?.shop_name || vendor?.name}<span className="text-[var(--color-brand)]">.</span>
                                            </h1>
                                            <Badge variant="success" className="bg-emerald-50 text-emerald-600 border-none px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest hidden sm:block">
                                                Certified Archive
                                            </Badge>
                                        </div>
                                        <p className="text-gray-400 font-bold tracking-tight text-lg mb-4 max-w-md">
                                            {vendor?.tagline || 'Premium Artisan'}
                                        </p>
                                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
                                            {stats.map(s => (
                                                <div key={s.label} className="flex items-center gap-2 group">
                                                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-black transition-colors">
                                                        <Icon icon={s.icon} className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-black text-black leading-none">{s.value}</p>
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 transition-colors">{s.label}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <Button
                                        variant={following ? 'secondary' : 'primary'}
                                        className={`flex-1 md:flex-none h-14 px-10 rounded-2xl shadow-xl transition-all duration-500 scale-100 active:scale-95 ${following ? 'bg-black text-white' : 'bg-[var(--color-brand)]'}`}
                                        onClick={() => setFollowing(!following)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <Icon icon={following ? "solar:check-read-bold" : "solar:user-plus-bold"} className="w-5 h-5" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{following ? 'Aligned' : 'Follow'}</span>
                                        </div>
                                    </Button>
                                    <Button variant="ghost" className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                                        <Icon icon="solar:chat-round-call-bold-duotone" className="w-6 h-6" />
                                    </Button>
                                    <Button variant="ghost" className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                                        <Icon icon="solar:share-bold-duotone" className="w-6 h-6" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Store Interface */}
                <div className="container py-12">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Information */}
                        <aside className="lg:w-80 flex-shrink-0">
                            <div className="sticky top-24 space-y-8">
                                {/* About Card */}
                                <div className="bg-gray-50 border border-black/5 rounded-[40px] p-10">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center gap-3">
                                        <Icon icon="solar:document-text-bold-duotone" className="w-5 h-5 text-black" />
                                        Manifesto
                                    </h3>
                                    <p className="text-sm font-bold text-gray-400 leading-relaxed mb-10">
                                        {vendor?.description || 'A premium shop dedicated to quality artifacts.'}
                                    </p>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center py-4 border-t border-black/5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Archived Since</span>
                                            <span className="text-xs font-black text-black">{vendor?.memberSince || '2024'}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-4 border-t border-black/5">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Response Rate</span>
                                            <span className="text-xs font-black text-emerald-500">{vendor?.responseRate || '100%'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Newsletter / Follow CTA */}
                                <div className="bg-black rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand)] opacity-20 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />
                                    <h4 className="text-lg font-black tracking-tight mb-4 relative z-10">Sync with {vendor.shop_name || vendor.name}</h4>
                                    <p className="text-xs text-white/50 font-bold mb-8 relative z-10 leading-relaxed">Receive notifications for exclusive archive arrivals and curated collection drops.</p>
                                    <div className="relative z-10 space-y-3">
                                        <input
                                            type="email"
                                            placeholder="COMM_CHANNEL@EMAIL.COM"
                                            className="w-full h-14 bg-white/10 border-none rounded-2xl px-6 text-[10px] font-black uppercase tracking-widest placeholder:text-white/20 focus:ring-2 focus:ring-[var(--color-brand)] transition-all"
                                        />
                                        <Button className="w-full h-14 bg-[var(--color-brand)] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:scale-[1.02] shadow-xl">Establish Protocol</Button>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Inventory Section */}
                        <div className="flex-1 min-w-0">
                            {/* Refinement Bar */}
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                                <div className="flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-[28px] p-2 overflow-x-auto scrollbar-none w-full md:w-auto">
                                    {['products', 'reviews', 'policies'].map(tab => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`px-8 py-4 rounded-[20px] text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === tab ? 'bg-black text-white shadow-xl scale-105' : 'text-gray-400 hover:text-black hover:bg-white'}`}
                                        >
                                            {tab}
                                            {tab === 'products' && <span className="ml-2 opacity-50">[{vendorProducts.length}]</span>}
                                        </button>
                                    ))}
                                </div>

                                {activeTab === 'products' && (
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                        <div className="relative flex-1 md:w-64">
                                            <Icon icon="solar:magnifer-linear" className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={e => setSearchQuery(e.target.value)}
                                                placeholder="QUERY ARCHIVE..."
                                                className="w-full h-14 pl-14 pr-6 bg-white border border-gray-100 focus:border-black rounded-[24px] text-[10px] font-black uppercase tracking-widest outline-none transition-all"
                                            />
                                        </div>
                                        <div className="relative">
                                            <select
                                                value={sortBy}
                                                onChange={e => setSortBy(e.target.value)}
                                                className="h-14 pl-6 pr-12 bg-white border border-gray-100 hover:border-black rounded-[24px] text-[10px] font-black uppercase tracking-widest outline-none transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="newest">Latest Release</option>
                                                <option value="price_asc">Investment: Low</option>
                                                <option value="price_desc">Investment: High</option>
                                            </select>
                                            <Icon icon="solar:alt-arrow-down-linear" className="absolute right-5 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Dynamic Content Rendering */}
                            <div className="animate-fade-in">
                                {activeTab === 'products' && (
                                    <>
                                        {loading ? (
                                            <div className="grid-products">
                                                {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
                                            </div>
                                        ) : vendorProducts.length > 0 ? (
                                            <div className="grid-products">
                                                {vendorProducts.map(p => <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />)}
                                            </div>
                                        ) : (
                                            <div className="text-center py-40 bg-gray-50 rounded-[48px] border-4 border-dashed border-gray-100 flex flex-col items-center">
                                                <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-10">
                                                    <Icon icon="solar:minimalistic-magnifer-broken" className="w-10 h-10 text-gray-300" />
                                                </div>
                                                <h3 className="text-3xl font-black mb-4 tracking-tight text-black">Sequence Empty</h3>
                                                <p className="text-gray-400 mb-12 max-w-sm mx-auto font-bold leading-relaxed">No artifacts match your current query parameters in this vault.</p>
                                                <Button variant="primary" onClick={() => { setSearchQuery(''); setSortBy('newest'); }} className="h-16 px-12 rounded-[24px] bg-black text-white hover:scale-105 transition-all text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-black/20">Clear Search Parameters</Button>
                                            </div>
                                        )}
                                    </>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="p-10 bg-black text-white rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col justify-center text-center">
                                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent" />
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-6">Archive Reliability</h4>
                                            <div className="text-7xl font-black mb-4 tracking-tighter text-[var(--color-brand)]">{vendor?.rating || 5.0}</div>
                                            <div className="flex justify-center mb-4 gap-1">
                                                {[1, 2, 3, 4, 5].map(s => <Icon key={s} icon="solar:star-bold" className={`w-5 h-5 ${s <= Math.floor(vendor?.rating || 5.0) ? 'text-[var(--color-brand)]' : 'text-white/10'}`} />)}
                                            </div>
                                            <p className="text-xs font-black uppercase tracking-widest text-white/40">Verified by {(vendor?.review_count || vendor?.reviewCount || 0).toLocaleString()} Participants</p>
                                        </div>

                                        <div className="space-y-6">
                                            {[
                                                { author: 'Michael T.', rating: 5, text: 'The authenticity of their archive is unmatched. Technical delivery was swift and secure.', date: '1 week ago' },
                                                { author: 'Anna P.', rating: 5, text: 'Exceptional communication during the acquisition process. The products exceed documented specs.', date: '2 weeks ago' },
                                                { author: 'David K.', rating: 4, text: 'Acquisition finalized successfully. Minor delay in logistics but support was highly coordinated.', date: '3 weeks ago' },
                                            ].map((r, i) => (
                                                <div key={i} className="p-8 bg-gray-50 rounded-[32px] border border-black/5 hover:border-black/20 transition-all">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-black font-black text-lg">{r.author[0]}</div>
                                                            <div>
                                                                <p className="font-black text-sm uppercase tracking-widest text-black leading-none mb-1">{r.author}</p>
                                                                <p className="text-[10px] font-bold text-gray-400">{r.date}</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-0.5">
                                                            {Array.from({ length: 5 }).map((_, s) => (
                                                                <Icon key={s} icon="solar:star-bold" className={`w-3 h-3 ${s < r.rating ? 'text-amber-400' : 'text-gray-200'}`} />
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <p className="text-sm font-bold text-gray-400 leading-relaxed italic">"{r.text}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'policies' && (
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {[
                                            { title: 'Logistics Protocol', icon: 'solar:delivery-bold-duotone', content: 'Standard processing timeframe: 24–48 hours. Secure global transport via vetted carriers. Real-time encryption for all tracking vectors.' },
                                            { title: 'Reversion Rights', icon: 'solar:refresh-square-bold-duotone', content: 'Protocol supports item reversion within 30 solar days of acquisition. Artifact must remain in original encrypted state and packaging.' },
                                            { title: 'Authenticity Shield', icon: 'solar:shield-check-bold-duotone', content: 'All archived units carry 1-Year Minimum Hardware Certification. Comprehensive warranty coverage documented at point of sale.' },
                                        ].map(p => (
                                            <div key={p.title} className="p-10 bg-gray-50 rounded-[40px] border border-black/5 hover:border-black transition-all group">
                                                <div className="w-16 h-16 rounded-[24px] bg-white shadow-xl flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-all duration-500">
                                                    <Icon icon={p.icon} className="w-8 h-8" />
                                                </div>
                                                <h3 className="text-xl font-black mb-4 tracking-tighter text-black uppercase">{p.title}</h3>
                                                <p className="text-sm font-bold text-gray-400 leading-relaxed">{p.content}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Recommendation Strip */}
            <section className="bg-gray-50 py-24 border-t border-gray-100">
                <div className="container">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-black text-black tracking-tighter mb-2">Discovery Hub</h2>
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Other vetted archives you may find compelling</p>
                        </div>
                        <Link to="/vendors" className="h-14 px-10 border-2 border-black rounded-2xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">All Vaults</Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {mockVendors.filter(v => v.slug !== vendor.slug).slice(0, 3).map(v => (
                            <Link key={v.slug} to={`/store/${v.slug}`} className="group relative overflow-hidden rounded-[40px] h-80">
                                <img src={v.banner} alt={v.name} className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                    <div className="flex items-center gap-4 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                        <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-black font-black text-xl shadow-2xl">{v.avatar}</div>
                                        <div>
                                            <h4 className="text-2xl font-black text-white tracking-tighter leading-tight">{v.name}</h4>
                                            <p className="text-[9px] font-black uppercase tracking-widest text-white/50">{v.tagline}</p>
                                        </div>
                                    </div>
                                    <div className="h-0.5 w-0 bg-[var(--color-brand)] group-hover:w-full transition-all duration-700 delay-100" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <QuickViewModal
                product={quickViewProduct}
                isOpen={!!quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </div>
    );
};

export default VendorStore;
