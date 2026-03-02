import { useState, useCallback } from 'react';
import { Icon } from '@iconify/react';

export default function VariantTable({ variants, onChange, duplicates = new Set() }) {
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [bulkField, setBulkField] = useState('price');
    const [bulkValue, setBulkValue] = useState('');

    const updateVariant = (key, field, value) => {
        onChange(variants.map(v => v._key === key ? { ...v, [field]: value } : v));
    };

    const removeVariant = (key) => {
        onChange(variants.filter(v => v._key !== key));
        setSelectedIds(prev => { const s = new Set(prev); s.delete(key); return s; });
    };

    const toggleAll = () => {
        if (selectedIds.size === variants.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(variants.map(v => v._key)));
        }
    };

    const toggleOne = (key) => {
        setSelectedIds(prev => {
            const s = new Set(prev);
            s.has(key) ? s.delete(key) : s.add(key);
            return s;
        });
    };

    const applyBulk = () => {
        if (!bulkValue && bulkValue !== 0) return;
        onChange(variants.map(v =>
            selectedIds.has(v._key) ? { ...v, [bulkField]: bulkValue } : v
        ));
        setBulkValue('');
    };

    const onDrop = useCallback((key, e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (!file || !file.type.startsWith('image/')) return;
        const url = URL.createObjectURL(file);
        updateVariant(key, 'image', url);
        updateVariant(key, '_imageFile', file);
    }, [variants]);

    const FIELD_OPTIONS = [
        { value: 'price', label: 'Unit Capital ($)' },
        { value: 'sale_price', label: 'Liquidation Price ($)' },
        { value: 'stock', label: 'Reserve Units' },
        { value: 'discount_value', label: 'Reduction Magnitude' },
        { value: 'shipping_weight', label: 'Metric Mass (kg)' },
    ];

    if (variants.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-600 bg-gray-50/50 dark:bg-gray-900/40 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[32px] animate-fade-in">
                <Icon icon="solar:magic-stick-3-bold-duotone" className="w-16 h-16 mb-6 opacity-20" />
                <p className="font-black text-xs uppercase tracking-[0.2em]">Matrix Empty</p>
                <p className="text-[10px] mt-2 opacity-50 font-bold">Configure dimensions to initialize variants.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Bulk Edit Bar */}
            {selectedIds.size > 0 && (
                <div className="flex flex-wrap items-center gap-4 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-[24px] px-6 py-4 animate-fade-in-up">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black">
                            {selectedIds.size}
                        </div>
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                            Entities Synchronized
                        </span>
                    </div>

                    <div className="flex flex-1 items-center gap-3">
                        <select
                            value={bulkField}
                            onChange={e => setBulkField(e.target.value)}
                            className="bg-white dark:bg-gray-900 border border-emerald-500/20 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-tight focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                        >
                            {FIELD_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                        <input
                            type="number"
                            value={bulkValue}
                            onChange={e => setBulkValue(e.target.value)}
                            placeholder="Value"
                            className="w-32 bg-white dark:bg-gray-900 border border-emerald-500/20 rounded-xl px-4 py-2 text-xs font-black focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                        />
                        <button
                            type="button"
                            onClick={applyBulk}
                            className="px-6 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-600 transition-all hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"
                        >
                            Propagate
                        </button>
                    </div>

                    <button type="button" onClick={() => setSelectedIds(new Set())} className="text-[10px] text-emerald-600 font-black hover:underline uppercase tracking-widest ml-auto">
                        Reset Selection
                    </button>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto rounded-[32px] border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/40 backdrop-blur-xl">
                <table className="w-full text-left border-collapse min-w-[1100px]">
                    <thead>
                        <tr className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                            <th className="py-5 pl-8 pr-2 w-8">
                                <input type="checkbox"
                                    checked={selectedIds.size === variants.length && variants.length > 0}
                                    onChange={toggleAll}
                                    className="accent-emerald-500 w-5 h-5 cursor-pointer rounded-lg"
                                />
                            </th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Configuration</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Identifier</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Financials</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Reduction</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Reserve</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Metrics</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Status</th>
                            <th className="py-5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Visual</th>
                            <th className="py-5 pr-8 w-8"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                        {variants.map((v, idx) => {
                            const isDup = duplicates.has(v._key);
                            const isSelected = selectedIds.has(v._key);
                            return (
                                <tr
                                    key={v._key}
                                    className={`transition-all ${isDup ? 'bg-rose-500/5' : isSelected ? 'bg-emerald-500/5' : 'hover:bg-gray-50/50 dark:hover:bg-gray-800/30'}`}
                                >
                                    <td className="pl-8 pr-2">
                                        <input type="checkbox"
                                            checked={isSelected}
                                            onChange={() => toggleOne(v._key)}
                                            className="accent-emerald-500 w-5 h-5 cursor-pointer rounded-lg"
                                        />
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex flex-col">
                                            <span className={`text-sm font-black uppercase tracking-tight ${isDup ? 'text-rose-500' : 'text-gray-900 dark:text-white'}`}>
                                                {v.label}
                                            </span>
                                            {isDup && (
                                                <div className="flex items-center gap-1 mt-1">
                                                    <Icon icon="solar:danger-bold-duotone" className="w-3 h-3 text-rose-500" />
                                                    <span className="text-[9px] text-rose-500 font-black uppercase tracking-widest">Duplicate Identity</span>
                                                </div>
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="space-y-1">
                                            <input type="text" value={v.sku || ''} onChange={e => updateVariant(v._key, 'sku', e.target.value)}
                                                placeholder="SKU"
                                                className="w-28 bg-transparent border-b border-gray-100 dark:border-gray-800 px-1 py-1 text-xs font-black text-gray-700 dark:text-gray-300 focus:outline-none focus:border-emerald-500 placeholder:opacity-20 uppercase tracking-tight" />
                                            <input type="text" value={v.barcode || ''} onChange={e => updateVariant(v._key, 'barcode', e.target.value)}
                                                placeholder="BARCODE"
                                                className="w-28 bg-transparent border-b border-gray-100 dark:border-gray-800 px-1 py-1 text-[10px] font-bold text-gray-400 dark:text-gray-500 focus:outline-none focus:border-emerald-500 placeholder:opacity-20 uppercase tracking-tight" />
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black text-gray-400">UNIT</span>
                                                <input type="number" step="0.01" value={v.price || ''} onChange={e => updateVariant(v._key, 'price', e.target.value)}
                                                    placeholder="0.00"
                                                    className="w-20 bg-gray-50 dark:bg-gray-900 border border-transparent rounded-lg px-2 py-1 text-xs font-black text-gray-900 dark:text-white focus:bg-white dark:focus:bg-black focus:border-emerald-500/50 outline-none transition-all" />
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black text-emerald-500">SALE</span>
                                                <input type="number" step="0.01" value={v.sale_price || ''} onChange={e => updateVariant(v._key, 'sale_price', e.target.value)}
                                                    placeholder="0.00"
                                                    className="w-20 bg-emerald-500/5 border border-transparent rounded-lg px-2 py-1 text-xs font-black text-emerald-600 dark:text-emerald-400 focus:bg-white dark:focus:bg-black focus:border-emerald-500/50 outline-none transition-all" />
                                            </div>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2">
                                            <select value={v.discount_type || 'none'} onChange={e => updateVariant(v._key, 'discount_type', e.target.value)}
                                                className="bg-transparent text-[10px] font-black uppercase text-gray-500 focus:outline-none cursor-pointer">
                                                <option value="none">NOMINAL</option>
                                                <option value="percentage">% SCALE</option>
                                                <option value="fixed">FIXED $</option>
                                            </select>
                                            {v.discount_type && v.discount_type !== 'none' && (
                                                <input type="number" step="0.01" value={v.discount_value || ''} onChange={e => updateVariant(v._key, 'discount_value', e.target.value)}
                                                    className="w-14 bg-gray-50 dark:bg-gray-900 border-0 rounded-lg px-2 py-1 text-xs font-black outline-none" />
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <input type="number" value={v.stock || ''} onChange={e => updateVariant(v._key, 'stock', e.target.value)}
                                            placeholder="0"
                                            className="w-16 bg-transparent border-b border-gray-100 dark:border-gray-800 text-sm font-black text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-all text-center" />
                                    </td>

                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-1">
                                            <input type="number" step="0.001" value={v.shipping_weight || ''} onChange={e => updateVariant(v._key, 'shipping_weight', e.target.value)}
                                                className="w-16 bg-transparent text-xs font-black focus:outline-none text-right" />
                                            <span className="text-[10px] font-black text-gray-400">KG</span>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4">
                                        <button type="button" onClick={() => updateVariant(v._key, 'is_active', !v.is_active)}
                                            className={`w-12 h-6 rounded-full transition-all relative ${v.is_active ? 'bg-emerald-500 shadow-md shadow-emerald-500/20' : 'bg-gray-200 dark:bg-gray-800'}`}>
                                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${v.is_active ? 'left-7' : 'left-1'}`}></div>
                                        </button>
                                    </td>

                                    <td className="px-4 py-4">
                                        <div
                                            onDrop={(e) => onDrop(v._key, e)}
                                            onDragOver={(e) => e.preventDefault()}
                                            className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-100 dark:border-gray-800 flex items-center justify-center overflow-hidden cursor-pointer hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group/img relative"
                                            onClick={() => document.getElementById(`img-upload-${v._key}`)?.click()}
                                        >
                                            {v.image ? (
                                                <img src={v.image} alt="" className="w-full h-full object-cover transition-transform group-hover/img:scale-110" />
                                            ) : (
                                                <Icon icon="solar:gallery-add-bold-duotone" className="w-6 h-6 text-gray-200 dark:text-gray-700 group-hover/img:text-emerald-500 transition-colors" />
                                            )}
                                            <input
                                                id={`img-upload-${v._key}`}
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files[0];
                                                    if (file) {
                                                        updateVariant(v._key, 'image', URL.createObjectURL(file));
                                                        updateVariant(v._key, '_imageFile', file);
                                                    }
                                                }}
                                            />
                                        </div>
                                    </td>

                                    <td className="pr-8">
                                        <button type="button" onClick={() => removeVariant(v._key)}
                                            className="w-10 h-10 rounded-2xl bg-rose-500/5 text-rose-500 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all active:scale-90 border border-rose-500/10">
                                            <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Matrix Online</span>
                </div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{variants.length} Configured Variations</p>
            </div>
        </div>
    );
}

