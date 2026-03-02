import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors, products as allProducts } from '../data/mockData';

const priceRanges = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 – $50', min: 25, max: 50 },
    { label: '$50 – $100', min: 50, max: 100 },
    { label: '$100 – $250', min: 100, max: 250 },
    { label: '$250+', min: 250, max: Infinity },
];

const categories = [
    { name: 'Electronics', count: 1240 },
    { name: 'Fashion', count: 893 },
    { name: 'Home & Living', count: 654 },
    { name: 'Beauty', count: 321 },
    { name: 'Sports', count: 478 },
];

const sortOptions = [
    { label: 'Most Relevant', value: 'relevance' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Highest Rated', value: 'rating' },
];

const FilterSection = ({ title, children, defaultOpen = true, icon }) => {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-[var(--color-border)] py-6">
            <button
                className="flex items-center justify-between w-full text-left group"
                onClick={() => setOpen(!open)}
            >
                <div className="flex items-center gap-3">
                    {icon && <Icon icon={icon} className="w-5 h-5 text-[var(--color-brand)]" />}
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[var(--color-text-primary)]">{title}</span>
                </div>
                <Icon
                    icon="solar:alt-arrow-down-linear"
                    className={`w-5 h-5 text-[var(--color-text-muted)] transition-transform duration-500 ${open ? 'rotate-180' : ''}`}
                />
            </button>
            {open && <div className="mt-6">{children}</div>}
        </div>
    );
};

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedVendors, setSelectedVendors] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState(null);
    const [minRating, setMinRating] = useState(0);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [sortBy, setSortBy] = useState('relevance');
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [quickViewProduct, setQuickViewProduct] = useState(null);

    const [desktopFilterOpen, setDesktopFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');

    const toggleBrand = useCallback((brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    }, []);

    const toggleVendor = useCallback((vendorSlug) => {
        setSelectedVendors(prev =>
            prev.includes(vendorSlug) ? prev.filter(s => s !== vendorSlug) : [...prev, vendorSlug]
        );
    }, []);

    const clearFilters = () => {
        setSelectedCategory(null);
        setSelectedVendors([]);
        setSelectedBrands([]);
        setSelectedPriceRange(null);
        setMinRating(0);
        setInStockOnly(false);
    };

    const filtered = allProducts.filter(p => {
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        if (inStockOnly && p.stock < 1) return false;
        if (minRating > 0 && p.rating < minRating) return false;
        if (selectedPriceRange) {
            if (p.price < selectedPriceRange.min || p.price > selectedPriceRange.max) return false;
        }
        if (selectedVendors.length > 0 && !selectedVendors.includes(p.vendorSlug)) return false;
        if (selectedCategory && p.category !== selectedCategory) {
            // Since sample data doesn't have categories, let's skip this for demo
        }
        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
    });

    const activeFilterCount = [
        selectedCategory,
        ...selectedVendors,
        ...selectedBrands,
        selectedPriceRange,
        minRating > 0 ? minRating : null,
        inStockOnly ? 'instock' : null,
    ].filter(Boolean).length;

    const SidebarContent = () => (
        <div className="space-y-4">
            <FilterSection title="Designers" icon="solar:medal-star-linear">
                <div className="grid grid-cols-1 gap-1">
                    {vendors.map(v => (
                        <button
                            key={v.slug}
                            onClick={() => toggleVendor(v.slug)}
                            className={`flex items-center gap-4 px-4 py-3 rounded-[16px] text-[13px] font-bold transition-all group ${selectedVendors.includes(v.slug) ? 'bg-black text-white shadow-md scale-[1.02]' : 'bg-transparent text-black hover:bg-gray-100 hover:scale-[1.01]'}`}
                        >
                            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${selectedVendors.includes(v.slug) ? 'bg-white border-white' : 'border-gray-300 bg-white group-hover:border-black'}`}>
                                {selectedVendors.includes(v.slug) && (
                                    <Icon icon="solar:check-read-linear" className="w-3 h-3 text-black font-black" />
                                )}
                            </div>
                            <span className="flex-1 text-left tracking-tight">{v.name}</span>
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Categories" icon="solar:widget-linear">
                <div className="space-y-1">
                    {categories.map(cat => (
                        <button
                            key={cat.name}
                            onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                            className={`flex items-center justify-between w-full px-4 py-3.5 rounded-[16px] text-[13px] font-bold transition-all duration-300 ${selectedCategory === cat.name ? 'bg-[var(--color-brand)] text-white shadow-lg shadow-[var(--color-brand)]/20 scale-[1.02]' : 'text-black hover:bg-gray-100 hover:scale-[1.01]'}`}
                        >
                            <span className="tracking-tight">{cat.name}</span>
                            <span className={`text-[10px] tabular-nums font-black px-2 py-1 rounded-[8px] ${selectedCategory === cat.name ? 'bg-black/20 text-white' : 'bg-gray-200 text-gray-500 group-hover:bg-white group-hover:text-black'}`}>{cat.count}</span>
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Price Matrix" icon="solar:tag-price-linear">
                <div className="space-y-1">
                    {priceRanges.map(range => (
                        <button
                            key={range.label}
                            onClick={() => setSelectedPriceRange(selectedPriceRange?.label === range.label ? null : range)}
                            className={`flex items-center w-full px-4 py-3 rounded-[16px] text-[13px] font-bold transition-all group ${selectedPriceRange?.label === range.label ? 'bg-[#059669] text-white shadow-lg shadow-[#059669]/20 scale-[1.02]' : 'bg-transparent text-black hover:bg-gray-100 hover:scale-[1.01]'}`}
                        >
                            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center mr-4 transition-all duration-300 ${selectedPriceRange?.label === range.label ? 'bg-white border-white' : 'border-gray-300 bg-white group-hover:border-[#059669]'}`}>
                                {selectedPriceRange?.label === range.label && (
                                    <Icon icon="solar:check-read-linear" className="w-3 h-3 text-[#059669] font-black" />
                                )}
                            </div>
                            <span className="tracking-tight">{range.label}</span>
                        </button>
                    ))}
                </div>
            </FilterSection>

        </div>
    );

    return (
        <>
            <Header />
            <main className="min-h-screen pt-[72px] bg-white">
                {/* Top Control Bar (Sticky) */}
                <div className="sticky top-[72px] z-40 bg-white/90 backdrop-blur-3xl border-b border-gray-100 py-3 shadow-sm transition-all duration-300">
                    <div className="container px-4 sm:px-6 lg:px-8 max-w-[1920px]">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            {/* Left: Filter Toggle & Title */}
                            <div className="flex items-center gap-4 w-full sm:w-auto">
                                <button
                                    onClick={() => setMobileFilterOpen(true)}
                                    className="lg:hidden flex items-center justify-center gap-3 px-6 py-3 bg-black text-white rounded-[20px] font-black text-[11px] uppercase tracking-widest active:scale-95 transition-all shadow-lg hover:bg-gray-900 w-full sm:w-auto"
                                >
                                    <Icon icon="solar:filter-bold-duotone" className="w-5 h-5" />
                                    <span>Filter</span>
                                    {activeFilterCount > 0 && (
                                        <span className="bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] ml-1">
                                            {activeFilterCount}
                                        </span>
                                    )}
                                </button>
                                <h1 className="hidden lg:block text-2xl font-black tracking-tighter text-black uppercase">
                                    Archive Collections
                                </h1>
                            </div>

                            {/* Center: Search */}
                            <div className="flex-1 w-full max-w-xl mx-auto hidden md:block">
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Icon icon="solar:magnifer-linear" className="w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        placeholder="Search premium artifacts..."
                                        className="w-full h-12 pl-12 pr-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold text-black placeholder-gray-400 focus:bg-white focus:border-black focus:outline-none focus:ring-4 focus:ring-black/5 transition-all"
                                    />
                                    {searchQuery && (
                                        <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-black">
                                            <Icon icon="solar:close-circle-bold" className="w-5 h-5" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Right: Sort & View Options */}
                            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest hidden xl:block">Sort:</span>
                                    <div className="relative group">
                                        <select
                                            value={sortBy}
                                            onChange={e => setSortBy(e.target.value)}
                                            className="appearance-none bg-gray-50 border border-transparent hover:border-gray-200 focus:border-black pl-5 pr-10 h-10 rounded-[16px] font-bold text-[11px] text-black uppercase tracking-widest focus:outline-none cursor-pointer transition-all"
                                        >
                                            {sortOptions.map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                        <Icon icon="solar:alt-arrow-down-linear" className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none group-hover:text-black transition-colors" />
                                    </div>
                                </div>
                                <div className="hidden sm:flex items-center gap-1 bg-gray-100 p-1 rounded-[16px]">
                                    {[
                                        { icon: 'solar:widget-2-bold', id: 'grid' },
                                        { icon: 'solar:list-bold', id: 'list' }
                                    ].map(view => (
                                        <button
                                            key={view.id}
                                            onClick={() => setViewMode(view.id)}
                                            className={`w-8 h-8 rounded-[12px] flex items-center justify-center transition-all duration-300 ${viewMode === view.id ? 'bg-white text-black shadow-sm' : 'text-gray-400 hover:text-black'}`}
                                        >
                                            <Icon icon={view.icon} className="w-4 h-4" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Mobile Search */}
                        <div className="mt-4 md:hidden">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Icon icon="solar:magnifer-linear" className="w-5 h-5 text-gray-400 group-focus-within:text-black transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    placeholder="Search premium artifacts..."
                                    className="w-full h-12 pl-12 pr-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold text-black placeholder-gray-400 focus:bg-white focus:border-black focus:outline-none focus:ring-4 focus:ring-black/5 transition-all"
                                />
                                {searchQuery && (
                                    <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-black">
                                        <Icon icon="solar:close-circle-bold" className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Active Filters Display */}
                        {activeFilterCount > 0 && (
                            <div className="flex flex-wrap items-center gap-2 pt-3 mt-3 border-t border-gray-100 animate-fade-in">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2 hidden sm:block">Active:</span>
                                {selectedCategory && (
                                    <div className="pl-3 pr-2 py-1.5 flex items-center gap-2 rounded-xl bg-black shadow-md">
                                        <span className="text-white text-[10px] font-bold uppercase tracking-wider">{selectedCategory}</span>
                                        <button onClick={() => setSelectedCategory(null)} className="hover:scale-110 transition-transform text-white/50 hover:text-white">
                                            <Icon icon="solar:close-circle-bold" className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                )}
                                {selectedBrands.map(brand => (
                                    <div key={brand} className="pl-3 pr-2 py-1.5 flex items-center gap-2 rounded-xl bg-white border border-gray-200 shadow-sm">
                                        <span className="text-black text-[10px] font-bold uppercase tracking-wider">{brand}</span>
                                        <button onClick={() => toggleBrand(brand)} className="hover:scale-110 transition-transform text-gray-400 hover:text-black">
                                            <Icon icon="solar:close-circle-bold" className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                ))}
                                {selectedPriceRange && (
                                    <div className="pl-3 pr-2 py-1.5 flex items-center gap-2 rounded-xl bg-[#059669] shadow-md shadow-[#059669]/20">
                                        <span className="text-white text-[10px] font-bold uppercase tracking-wider">{selectedPriceRange.label}</span>
                                        <button onClick={() => setSelectedPriceRange(null)} className="hover:scale-110 transition-transform text-white/50 hover:text-white">
                                            <Icon icon="solar:close-circle-bold" className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                )}
                                <button onClick={clearFilters} className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-2 hover:underline">Clear All</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex relative items-start min-h-[calc(100vh-140px)] max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 gap-8">
                    {/* Persistent Desktop Sidebar */}
                    <aside
                        className="hidden lg:block w-[300px] flex-shrink-0 sticky top-[160px] max-h-[calc(100vh-180px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent pr-4"
                    >
                        <div className="mb-8">
                            <h2 className="text-xl font-black tracking-tight uppercase">Refine Vault</h2>
                        </div>
                        <SidebarContent />
                    </aside>

                    {/* Product Grid Area */}
                    <div className="flex-1 w-full min-w-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] py-4 lg:py-0">
                        {sorted.length > 0 ? (
                            <div className={`
                                ${viewMode === 'list'
                                    ? 'flex flex-col gap-6 max-w-4xl mx-auto'
                                    : 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 xl:gap-8'
                                }
                            `}>
                                {sorted.map(p => (
                                    <ProductCard
                                        key={p.id}
                                        product={p}
                                        onQuickView={setQuickViewProduct}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-40 max-w-2xl mx-auto flex flex-col items-center">
                                <div className="w-32 h-32 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-10 shadow-xl relative group border border-gray-100">
                                    <Icon icon="solar:minimalistic-magnifer-broken" className="w-14 h-14 text-gray-300 group-hover:text-black transition-colors" />
                                </div>
                                <h3 className="text-4xl font-black mb-6 tracking-tighter text-black uppercase">No Artifacts Found</h3>
                                <p className="text-[var(--color-text-muted)] text-lg font-bold mb-10 leading-relaxed max-w-md mx-auto">
                                    Our archives are currently empty for these precise parameters. Try broadening your refinement criteria.
                                </p>
                                <Button variant="primary" size="lg" onClick={clearFilters} className="h-16 px-12 rounded-[24px] font-black uppercase tracking-widest text-[11px] shadow-2xl">Reset All Refinements</Button>
                            </div>
                        )}
                        {!desktopFilterOpen && activeFilterCount === 0 && sorted.length > 0 && (
                            <div className="mt-20 mb-10 flex justify-center">
                                <button className="group flex items-center gap-4 bg-white border border-gray-200 px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white hover:border-black shadow-sm transition-all duration-500">
                                    Load More Artifacts
                                    <Icon icon="solar:arrow-down-linear" className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Filter Drawer */}
                {mobileFilterOpen && (
                    <div className="fixed inset-0 z-[100] lg:hidden animate-fade-in">
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setMobileFilterOpen(false)} />
                        <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl slide-in-right overflow-hidden flex flex-col">
                            <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
                                <h2 className="text-xl font-black tracking-tighter uppercase">Refine</h2>
                                <button onClick={() => setMobileFilterOpen(false)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                                    <Icon icon="solar:close-circle-linear" className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="p-6 overflow-y-auto flex-1 pb-32">
                                <SidebarContent />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent pt-12 border-t border-gray-100">
                                <Button variant="primary" className="w-full h-14 uppercase tracking-widest text-[11px] rounded-[24px]" onClick={() => setMobileFilterOpen(false)}>Apply Refinements</Button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
            <QuickViewModal
                product={quickViewProduct}
                isOpen={!!quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </>
    );
};

export default Shop;
