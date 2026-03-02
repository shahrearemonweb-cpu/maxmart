import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Header, Footer, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors as mockVendors } from '../data/mockData';

const Vendors = () => {
    const [realVendors, setRealVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/vendors')
            .then(res => {
                setRealVendors(res.data.data || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const displayVendors = realVendors.length > 0 ? realVendors : mockVendors;
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <main className="pt-20">
                {/* Hero Section */}
                <section className="relative h-[60vh] flex items-center overflow-hidden bg-black">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
                            className="w-full h-full object-cover opacity-60 scale-110"
                            alt="Marketplace background"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
                    </div>

                    <div className="container relative z-10 text-center">
                        <Badge variant="outline" className="mb-6 border-white/20 text-white/60 px-6 py-2 rounded-full uppercase tracking-[0.4em] text-[10px] font-black">
                            Curation
                        </Badge>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none mb-8">
                            Curated <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand)] to-[var(--color-accent)]">Artisans.</span>
                        </h1>
                        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                            Discover the world's most innovative designers and technical archives,
                            hand-picked for their commitment to quality and architectural integrity.
                        </p>
                    </div>
                </section>

                <section className="py-32 container">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-12 h-12 rounded-full border-4 border-[var(--color-brand)] border-t-transparent animate-spin mb-4" />
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Loading Artisans...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {displayVendors.map((vendor) => (
                                <Link
                                    key={vendor.id}
                                    to={`/store/${vendor.slug}`}
                                    className="group relative flex flex-col h-full bg-[#f8f8f8] rounded-[48px] overflow-hidden border border-black/5 hover:border-black/10 transition-all duration-700 hover:shadow-2xl hover:shadow-black/5"
                                >
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img
                                            src={vendor.banner}
                                            alt={vendor.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                        <div className="absolute top-8 left-8">
                                            <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center border border-white/20 shadow-xl overflow-hidden text-white font-black text-2xl">
                                                {vendor.logo ? <img src={vendor.logo} alt={vendor.name || vendor.shop_name} className="w-full h-full object-cover" /> : (vendor.avatar || (vendor.shop_name || vendor.name).charAt(0))}
                                            </div>
                                        </div>
                                        <div className="absolute top-8 right-8">
                                            <Badge variant="brand" className="bg-black/80 backdrop-blur-md border-none text-white px-4 py-2 rounded-xl text-[10px] font-black flex items-center gap-2">
                                                <Icon icon="solar:star-bold" className="w-3 h-3 text-[var(--color-brand)]" />
                                                {vendor.rating}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className="p-10 flex flex-col flex-1">
                                        <div className="mb-6">
                                            <h3 className="text-3xl font-black text-black tracking-tight mb-2 group-hover:text-[var(--color-brand)] transition-colors">
                                                {vendor.shop_name || vendor.name}
                                            </h3>
                                            <p className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-400">
                                                {vendor.tagline || 'Premium Artisan'}
                                            </p>
                                        </div>

                                        <p className="text-gray-500 text-sm font-medium leading-relaxed line-clamp-3 mb-10">
                                            {vendor.description}
                                        </p>

                                        <div className="mt-auto pt-8 border-t border-black/5 flex items-center justify-between">
                                            <div className="flex -space-x-3">
                                                {[1, 2, 3].map((s) => (
                                                    <div key={s} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden">
                                                        <img
                                                            src={`https://i.pravatar.cc/100?u=${vendor.slug}${s}`}
                                                            alt="User"
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                ))}
                                                <div className="w-8 h-8 rounded-full border-2 border-white bg-black flex items-center justify-center text-[8px] font-black text-white">
                                                    8k+
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-black group-hover:translate-x-2 transition-transform duration-500">
                                                Enter Atelier
                                                <Icon icon="solar:alt-arrow-right-bold" className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/* Spotlight CTA */}
                <section className="py-40 bg-black text-white text-center overflow-hidden relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-brand)] rounded-full blur-[200px] opacity-10 animate-pulse" />

                    <div className="container relative z-10">
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">
                            Ready to Launch <br />
                            Your <span className="text-[var(--color-brand)]">Archive?</span>
                        </h2>
                        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-16 font-medium leading-relaxed">
                            Join the world's leading artisans and showcase your products to a global audience of curators.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <button className="h-16 px-12 bg-white text-black rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-[var(--color-brand)] hover:text-white transition-all duration-500 shadow-xl active:scale-95">
                                Start Selling
                            </button>
                            <button className="h-16 px-12 border-2 border-white/20 text-white rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-white/10 transition-all duration-500 active:scale-95">
                                Partner Guide
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Vendors;
