import { Icon } from '@iconify/react';

export default function AttributeBuilder({ attributes, onChange }) {
    const MAX_ATTRIBUTES = 3;

    const addAttribute = () => {
        if (attributes.length >= MAX_ATTRIBUTES) return;
        onChange([...attributes, { name: '', values: [{ value: '', color_swatch: null }] }]);
    };

    const removeAttribute = (attrIndex) => {
        onChange(attributes.filter((_, i) => i !== attrIndex));
    };

    const updateAttributeName = (attrIndex, name) => {
        const updated = [...attributes];
        updated[attrIndex] = { ...updated[attrIndex], name };
        onChange(updated);
    };

    const addValue = (attrIndex) => {
        const updated = [...attributes];
        updated[attrIndex] = {
            ...updated[attrIndex],
            values: [...updated[attrIndex].values, { value: '', color_swatch: null }],
        };
        onChange(updated);
    };

    const removeValue = (attrIndex, valueIndex) => {
        const updated = [...attributes];
        updated[attrIndex] = {
            ...updated[attrIndex],
            values: updated[attrIndex].values.filter((_, i) => i !== valueIndex),
        };
        onChange(updated);
    };

    const updateValue = (attrIndex, valueIndex, field, val) => {
        const updated = [...attributes];
        const values = [...updated[attrIndex].values];
        values[valueIndex] = { ...values[valueIndex], [field]: val };
        updated[attrIndex] = { ...updated[attrIndex], values };
        onChange(updated);
    };

    return (
        <div className="space-y-8">
            {attributes.map((attr, attrIndex) => (
                <div key={attrIndex} className="bg-white dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800 rounded-[28px] p-6 lg:p-8 space-y-6 relative group/card transition-all hover:border-emerald-500/30">
                    <div className="flex items-center gap-6">
                        <div className="flex-1 space-y-2">
                            <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic px-1">
                                Dimension {attrIndex + 1} Designation
                            </label>
                            <input
                                type="text"
                                value={attr.name}
                                onChange={(e) => updateAttributeName(attrIndex, e.target.value)}
                                placeholder="e.g. Size, Tone, Material"
                                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-6 py-3.5 text-sm font-black text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all uppercase tracking-tight"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => removeAttribute(attrIndex)}
                            className="mt-6 w-12 h-12 rounded-2xl bg-rose-500/5 text-rose-500 border border-rose-500/10 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all duration-300 active:scale-90"
                        >
                            <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic px-1">Value Collection</label>
                        <div className="flex flex-wrap gap-3">
                            {attr.values.map((v, valueIndex) => (
                                <div key={valueIndex} className="flex items-center gap-3 bg-gray-50 dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800 rounded-2xl pl-4 pr-2 py-2 group/value hover:border-emerald-500/30 transition-all">
                                    {(attr.name.toLowerCase().includes('color') || attr.name.toLowerCase().includes('colour')) && (
                                        <div className="relative">
                                            <input
                                                type="color"
                                                value={v.color_swatch || '#000000'}
                                                onChange={(e) => updateValue(attrIndex, valueIndex, 'color_swatch', e.target.value)}
                                                className="w-6 h-6 rounded-lg border-0 cursor-pointer p-0 bg-transparent overflow-hidden"
                                                title="Tone Registry"
                                            />
                                        </div>
                                    )}
                                    <input
                                        type="text"
                                        value={v.value}
                                        onChange={(e) => updateValue(attrIndex, valueIndex, 'value', e.target.value)}
                                        placeholder="Value"
                                        className="w-24 text-sm font-black text-gray-700 dark:text-gray-300 bg-transparent focus:outline-none placeholder:opacity-20 uppercase tracking-tight"
                                    />
                                    {attr.values.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeValue(attrIndex, valueIndex)}
                                            className="w-7 h-7 rounded-xl bg-white dark:bg-gray-800 text-gray-400 hover:text-rose-500 border border-gray-100 dark:border-gray-700 flex items-center justify-center transition-all active:scale-90"
                                        >
                                            <Icon icon="solar:close-circle-bold-duotone" className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() => addValue(attrIndex)}
                                className="flex items-center gap-2 px-5 py-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/5 border border-emerald-500/20 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all active:scale-95"
                            >
                                <Icon icon="solar:add-circle-bold-duotone" className="w-4 h-4" /> Expand
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {attributes.length < MAX_ATTRIBUTES && (
                <button
                    type="button"
                    onClick={addAttribute}
                    className="flex flex-col items-center gap-2 py-8 border-2 border-dashed border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 rounded-[32px] hover:border-emerald-500/50 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all w-full group"
                >
                    <Icon icon="solar:add-square-bold-duotone" className="w-10 h-10 transition-transform group-hover:scale-110" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Initialize New Dimension</span>
                    <span className="text-[9px] font-bold opacity-40">{attributes.length} of {MAX_ATTRIBUTES} active</span>
                </button>
            )}
        </div>
    );
}

