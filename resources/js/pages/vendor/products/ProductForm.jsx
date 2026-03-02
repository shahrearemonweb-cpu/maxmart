import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';
import AttributeBuilder from '../../../components/vendor/products/AttributeBuilder';
import VariantTable from '../../../components/vendor/products/VariantTable';

// ─────────────────────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────────────────────

function cartesian(arrays) {
    return arrays.reduce((acc, curr) => {
        const result = [];
        acc.forEach(a => curr.forEach(b => result.push([...a, b])));
        return result;
    }, [[]]);
}

function generateVariants(attributes, existingVariants = []) {
    const validAttrs = attributes.filter(a => a.name && a.values.some(v => v.value.trim()));
    if (validAttrs.length === 0) return [];

    const valueSets = validAttrs.map(a => a.values.filter(v => v.value.trim()));
    const combos = cartesian(valueSets);

    return combos.map(combo => {
        const label = combo.map(v => v.value).join(' / ');
        const _key = combo.map(v => v.value).join('|').toLowerCase();

        const existing = existingVariants.find(ev => ev._key === _key || ev.label === label);

        return {
            _key,
            label,
            id: existing?.id ?? null,
            attribute_value_ids: combo.map(v => v._id).filter(Boolean),
            sku: existing?.sku ?? '',
            barcode: existing?.barcode ?? '',
            price: existing?.price ?? '',
            sale_price: existing?.sale_price ?? '',
            discount_type: existing?.discount_type ?? 'none',
            discount_value: existing?.discount_value ?? '',
            stock: existing?.stock ?? '',
            shipping_weight: existing?.shipping_weight ?? '',
            is_active: existing?.is_active ?? true,
            image: existing?.image ?? null,
        };
    });
}

function findDuplicates(variants) {
    const seen = new Set();
    const dupes = new Set();
    variants.forEach(v => {
        if (seen.has(v._key)) dupes.add(v._key);
        seen.add(v._key);
    });
    return dupes;
}

// ─────────────────────────────────────────────────────────────────────────────
// Tab IDs
// ─────────────────────────────────────────────────────────────────────────────
const TABS = [
    { id: 'basic', label: 'Basic Configuration', icon: 'solar:document-bold-duotone' },
    { id: 'attrs', label: 'Attribute Matrix', icon: 'solar:tag-bold-duotone' },
    { id: 'variants', label: 'Variant Registry', icon: 'solar:layers-bold-duotone' },
];

export default function ProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [activeTab, setActiveTab] = useState('basic');
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    const [basic, setBasic] = useState({
        name: '',
        description: '',
        type: 'simple',
        price: '',
        original_price: '',
        stock: '',
        sku: '',
        is_active: true,
    });

    const [attributes, setAttributes] = useState([]);
    const [variants, setVariants] = useState([]);
    const [variantsGenerated, setVariantsGenerated] = useState(false);

    const duplicates = useMemo(() => findDuplicates(variants), [variants]);
    const hasDuplicates = duplicates.size > 0;

    useEffect(() => {
        if (!isEdit) return;

        const load = async () => {
            try {
                const { data } = await api.get(`/api/v1/vendor/products/${id}`);

                setBasic({
                    name: data.name ?? '',
                    description: data.description ?? '',
                    type: data.type ?? 'simple',
                    price: data.price ?? '',
                    original_price: data.original_price ?? '',
                    stock: data.stock ?? '',
                    sku: data.sku ?? '',
                    is_active: data.is_active ?? true,
                });

                if (data.type === 'variable') {
                    const loadedAttrs = (data.attributes ?? []).map(attr => ({
                        name: attr.name,
                        values: (attr.values ?? []).map(v => ({
                            _id: v.id,
                            value: v.value,
                            color_swatch: v.color_swatch,
                        })),
                    }));
                    setAttributes(loadedAttrs);

                    const loadedVariants = (data.variants ?? []).map(variantApi => {
                        const label = variantApi.attribute_values.map(av => av.value).join(' / ');
                        const _key = variantApi.attribute_values.map(av => av.value).join('|').toLowerCase();
                        return {
                            _key,
                            label,
                            id: variantApi.id,
                            attribute_value_ids: variantApi.attribute_values.map(av => av.id),
                            sku: variantApi.sku ?? '',
                            barcode: variantApi.barcode ?? '',
                            price: variantApi.price ?? '',
                            sale_price: variantApi.sale_price ?? '',
                            discount_type: variantApi.discount_type ?? 'none',
                            discount_value: variantApi.discount_value ?? '',
                            stock: variantApi.stock ?? '',
                            shipping_weight: variantApi.shipping_weight ?? '',
                            is_active: variantApi.is_active ?? true,
                            image: variantApi.image ?? null,
                        };
                    });
                    setVariants(loadedVariants);
                    setVariantsGenerated(true);
                }
            } catch {
                toast.error('Failed to load listing');
                navigate('/vendor/products');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const handleTypeChange = (type) => {
        setBasic(b => ({ ...b, type }));
        if (type === 'variable' && attributes.length === 0) {
            setAttributes([{ name: '', values: [{ value: '', color_swatch: null }] }]);
        }
    };

    const handleGenerate = () => {
        const generated = generateVariants(attributes, variants);
        if (generated.length === 0) {
            toast.warning('Define attributes and values before generation.');
            return;
        }
        if (generated.length > 200) {
            toast.error('Matrix complexity limit exceeded (max 200 variants).');
            return;
        }
        setVariants(generated);
        setVariantsGenerated(true);
        setActiveTab('variants');
        toast.success(`Generated ${generated.length} variant protocols!`);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (hasDuplicates) {
            toast.error('Resolve variant conflicts before syncing.');
            setActiveTab('variants');
            return;
        }

        if (basic.type === 'variable' && variants.length === 0) {
            toast.error('Variable products require a variant matrix.');
            setActiveTab('attrs');
            return;
        }

        const missingPrice = variants.some(v => !v.price && v.price !== 0);
        if (basic.type === 'variable' && missingPrice) {
            toast.error('All variant protocols must contain a valuation.');
            setActiveTab('variants');
            return;
        }

        setSaving(true);

        const attributesPayload = attributes.map((attr, pos) => ({
            name: attr.name,
            position: pos,
            values: attr.values
                .filter(v => v.value.trim())
                .map((v, vPos) => ({
                    value: v.value,
                    color_swatch: v.color_swatch ?? null,
                    position: vPos,
                })),
        }));

        const variantsPayload = variants.map(v => ({
            id: v.id ?? undefined,
            sku: v.sku || null,
            barcode: v.barcode || null,
            price: parseFloat(v.price) || 0,
            sale_price: v.sale_price ? parseFloat(v.sale_price) : null,
            discount_type: v.discount_type || 'none',
            discount_value: parseFloat(v.discount_value) || 0,
            stock: parseInt(v.stock) || 0,
            shipping_weight: v.shipping_weight ? parseFloat(v.shipping_weight) : null,
            is_active: v.is_active,
            attribute_value_ids: v.attribute_value_ids ?? [],
        }));

        const payload = {
            ...basic,
            ...(basic.type === 'variable' && {
                attributes: attributesPayload,
                variants: variantsPayload,
            }),
        };

        try {
            if (isEdit) {
                await api.put(`/api/v1/vendor/products/${id}`, payload);
                toast.success('Listing sync completed');
            } else {
                await api.post('/api/v1/vendor/products', payload);
                toast.success('New listing published to archive');
            }
            navigate('/vendor/products');
        } catch (err) {
            const msg = err.response?.data?.message
                ?? Object.values(err.response?.data?.errors ?? {})[0]?.[0]
                ?? 'Critical failure during sync';
            toast.error(msg);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
            <div className="w-12 h-12 rounded-2xl border-4 border-emerald-500 border-t-transparent animate-spin mb-4" />
            <p className="text-sm font-black text-gray-400 uppercase tracking-widest animate-pulse">Initializing Interface...</p>
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-10 animate-fade-in-up max-w-[1400px] pb-24">

            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-2">
                <div>
                    <Link to="/vendor/products" className="inline-flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-emerald-500 transition-colors mb-3 italic">
                        <Icon icon="solar:alt-arrow-left-bold-duotone" className="w-4 h-4" /> Return to Archives
                    </Link>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter italic">
                        {isEdit ? 'Listing Amendment' : 'Inventory Creation'}
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/vendor/products" className="px-8 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all flex items-center gap-2">
                        Abort
                    </Link>
                    <button type="submit" disabled={saving || hasDuplicates}
                        className="px-10 py-3 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all disabled:opacity-40 flex items-center gap-3 active:scale-95">
                        {saving ? <Icon icon="solar:refresh-linear" className="w-5 h-5 animate-spin" /> : <Icon icon="solar:pin-bold-duotone" className="w-5 h-5" />}
                        {isEdit ? 'Sync Changes' : 'Publish Listing'}
                    </button>
                </div>
            </div>

            {/* Tab Navigation */}
            {basic.type === 'variable' && (
                <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-[22px] w-fit border border-gray-200 dark:border-gray-700/50 mx-2">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-widest rounded-[16px] transition-all duration-300 ${activeTab === tab.id
                                ? 'bg-white dark:bg-gray-700 text-emerald-500 shadow-md scale-105'
                                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            <Icon icon={tab.icon} className="w-5 h-5" />
                            <span className="hidden sm:inline">{tab.label}</span>
                            {tab.id === 'variants' && variants.length > 0 && (
                                <span className={`ml-1 text-[9px] px-2 py-0.5 rounded-full font-black ${hasDuplicates ? 'bg-rose-500 text-white' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                                    {variants.length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* ── TAB 1: Basic Info ─────────────────────────────────────────── */}
            {(activeTab === 'basic' || basic.type === 'simple') && (
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-8 lg:p-12 shadow-sm space-y-10">

                            {/* Product Type Selector */}
                            <div className="space-y-6">
                                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Classification Strategy</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { value: 'simple', label: 'Simple listing', desc: 'Unified price & inventory', icon: 'solar:box-bold-duotone' },
                                        { value: 'variable', label: 'Matrix listing', desc: 'Multi-variant parameters', icon: 'solar:layers-bold-duotone' },
                                    ].map(opt => (
                                        <button
                                            key={opt.value}
                                            type="button"
                                            onClick={() => handleTypeChange(opt.value)}
                                            className={`flex flex-col items-start gap-3 p-6 rounded-[28px] border-2 transition-all group text-left ${basic.type === opt.value
                                                ? 'border-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10 shadow-lg scale-105'
                                                : 'border-gray-100 dark:border-gray-700/50 bg-white dark:bg-gray-800/20 hover:border-emerald-500/50'
                                                }`}
                                        >
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${basic.type === opt.value ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-gray-50 dark:bg-gray-700 text-gray-400 group-hover:bg-emerald-500/10 group-hover:text-emerald-500'}`}>
                                                <Icon icon={opt.icon} className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black uppercase tracking-tight text-gray-900 dark:text-white">{opt.label}</p>
                                                <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 mt-1 italic uppercase tracking-widest">{opt.desc}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="w-full h-px bg-gray-50 dark:bg-gray-700/50" />

                            {/* Name & Description */}
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Public Identifier (Product Name)</label>
                                    <input type="text" value={basic.name} onChange={e => setBasic(b => ({ ...b, name: e.target.value }))} required
                                        placeholder="Enter designation..."
                                        className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[22px] px-8 py-5 text-lg font-black text-gray-900 dark:text-white placeholder:opacity-30 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all italic" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Listing Brief (Description)</label>
                                    <textarea value={basic.description} onChange={e => setBasic(b => ({ ...b, description: e.target.value }))} rows={6}
                                        placeholder="Detail the specifications..."
                                        className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[28px] px-8 py-6 text-sm font-bold text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all resize-none italic leading-relaxed" />
                                </div>
                            </div>

                            {/* Simple Product Price/Stock */}
                            {basic.type === 'simple' && (
                                <div className="space-y-10 animate-fade-in-up">
                                    <div className="w-full h-px bg-gray-50 dark:bg-gray-700/50" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Valuation (Price)</label>
                                            <div className="relative">
                                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-500 font-black">$</span>
                                                <input type="number" step="0.01" value={basic.price} onChange={e => setBasic(b => ({ ...b, price: e.target.value }))} required
                                                    className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[20px] pl-12 pr-6 py-4 text-sm font-black text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Retail Reference</label>
                                            <div className="relative">
                                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 font-black">$</span>
                                                <input type="number" step="0.01" value={basic.original_price} onChange={e => setBasic(b => ({ ...b, original_price: e.target.value }))}
                                                    className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[20px] pl-12 pr-6 py-4 text-sm font-black text-gray-400 line-through focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all italic opacity-60" />
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Unit Reserves</label>
                                            <input type="number" value={basic.stock} onChange={e => setBasic(b => ({ ...b, stock: e.target.value }))} required
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[20px] px-6 py-4 text-sm font-black text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Variable hint */}
                            {basic.type === 'variable' && (
                                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-[28px] p-6 flex items-start gap-4 animate-fade-in">
                                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0">
                                        <Icon icon="solar:info-circle-bold-duotone" className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black text-emerald-600 uppercase tracking-tight">Active Matrix Logic</p>
                                        <p className="text-xs font-medium text-emerald-700/70 mt-1 leading-relaxed italic">Inventory and valuation protocols are decentralized across the variant matrix. Configure the <span className="text-emerald-600 font-bold underline">Attribute Matrix</span> to continue.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Secondary Controls */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] p-8 shadow-sm space-y-8">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Operational State</h3>

                            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
                                <span className="text-xs font-black uppercase text-gray-700 dark:text-gray-300">Live Status</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" checked={basic.is_active} onChange={e => setBasic(b => ({ ...b, is_active: e.target.checked }))} className="sr-only peer" />
                                    <div className="w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                                </label>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1 italic">Archive Reference (SKU)</label>
                                <input type="text" value={basic.sku} onChange={e => setBasic(b => ({ ...b, sku: e.target.value }))}
                                    placeholder="REF-XXX"
                                    className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-[20px] px-6 py-4 text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                            </div>
                        </div>

                        <div className="bg-emerald-500 text-white rounded-[32px] p-8 shadow-xl shadow-emerald-500/20 relative overflow-hidden">
                            <Icon icon="solar:medal-star-bold-duotone" className="w-12 h-12 mb-4 opacity-30" />
                            <h3 className="text-xl font-black tracking-tight uppercase italic leading-tight">Elite Visibility Protocol</h3>
                            <p className="text-xs font-medium text-emerald-50 mt-3 leading-relaxed italic">Verified listings are indexed 60% faster in the main marketplace archives.</p>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                        </div>
                    </div>
                </div>
            )}

            {/* ── TAB 2: Attributes ─────────────────────────────────────────── */}
            {activeTab === 'attrs' && basic.type === 'variable' && (
                <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-8 lg:p-12 shadow-sm space-y-10">
                    <div className="flex items-start justify-between flex-wrap gap-6">
                        <div>
                            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase italic">Attribute Matrix</h2>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-2 italic leading-relaxed">Map the structural parameters of your listing (up to 3 dimensions).</p>
                        </div>
                        <button
                            type="button"
                            onClick={handleGenerate}
                            disabled={attributes.length === 0}
                            className="px-8 py-3.5 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all disabled:opacity-40 flex items-center gap-3 active:scale-95"
                        >
                            <Icon icon="solar:magic-stick-3-bold-duotone" className="w-5 h-5" />
                            Compute Protocols
                        </button>
                    </div>

                    <div className="w-full h-px bg-gray-50 dark:bg-gray-700/50" />

                    <AttributeBuilder attributes={attributes} onChange={setAttributes} />

                    {variantsGenerated && (
                        <div className="flex items-center justify-between pt-10 mt-10 border-t border-gray-100 dark:border-gray-700/50">
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest italic">
                                Active matrix contains <span className="text-emerald-500 font-black">{variants.length}</span> unique paths.
                            </p>
                            <button type="button" onClick={() => setActiveTab('variants')}
                                className="flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-gray-900 text-[10px] font-black text-emerald-500 uppercase tracking-widest rounded-xl hover:bg-emerald-500 hover:text-white transition-all duration-500 border border-emerald-500/20">
                                Verify Registry <Icon icon="solar:alt-arrow-right-bold-duotone" className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ── TAB 3: Variants ───────────────────────────────────────────── */}
            {activeTab === 'variants' && basic.type === 'variable' && (
                <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-8 lg:p-10 shadow-sm space-y-8">
                    <div className="flex items-start justify-between flex-wrap gap-6">
                        <div>
                            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase italic">Variant Registry</h2>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-2 italic leading-relaxed">Configuring individual operational parameters for each matrix path.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            {hasDuplicates && (
                                <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 animate-pulse">
                                    <Icon icon="solar:danger-bold-duotone" className="w-5 h-5" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">{duplicates.size} Path Conflicts</span>
                                </div>
                            )}
                            <button type="button" onClick={() => { setActiveTab('attrs'); }}
                                className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[10px] font-black text-gray-500 uppercase tracking-widest rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all flex items-center gap-3">
                                <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5" />
                                Recompute Matrix
                            </button>
                        </div>
                    </div>

                    <div className="w-full h-px bg-gray-50 dark:bg-gray-700/50" />

                    <VariantTable variants={variants} onChange={setVariants} duplicates={duplicates} />
                </div>
            )}
        </form>
    );
}

