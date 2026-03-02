import { useState } from 'react';
import { useVendorAuth } from '../../context/VendorAuthContext';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

export default function Settings() {
    const { vendor } = useVendorAuth();
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        shop_name: vendor?.shop_name || '',
        description: vendor?.description || '',
        phone: vendor?.phone || '',
        address: vendor?.address || '',
    });

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await new Promise(r => setTimeout(r, 800)); // Simulating protocol sync
            toast.success('Configuration updated in archive');
        } catch {
            toast.error('Sync failure detected');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-4xl space-y-10 animate-fade-in-up pb-20">
            {/* Header Section */}
            <div className="px-2">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2 italic">Sector Configuration</h1>
                <p className="text-gray-500 dark:text-gray-400 font-medium italic">Adjust your store's operational parameters and public identifiers.</p>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-800/50 rounded-2xl w-fit border border-gray-200 dark:border-gray-700/50">
                {['profile', 'security', 'billing'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === tab
                            ? 'bg-white dark:bg-gray-700 text-emerald-500 shadow-md'
                            : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'profile' && (
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Visual Interface Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] p-8 shadow-sm flex flex-col items-center text-center group">
                            <div className="relative w-24 h-24 mb-6">
                                <div className="absolute inset-0 bg-emerald-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
                                <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-3xl font-black shadow-xl">
                                    {vendor?.shop_name?.charAt(0) || 'V'}
                                </div>
                                <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 flex items-center justify-center text-gray-500 hover:text-emerald-500 shadow-lg transition-all active:scale-90">
                                    <Icon icon="solar:camera-bold-duotone" className="w-5 h-5" />
                                </button>
                            </div>
                            <h2 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight">{vendor?.shop_name}</h2>
                            <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-1">ID: {vendor?.id?.toString().padStart(6, '0')}</p>

                            <div className="w-full h-px bg-gray-50 dark:bg-gray-700/50 my-6" />

                            <div className="w-full flex justify-between items-center px-2">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Portal State</span>
                                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">Active</span>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-emerald-600 dark:to-teal-700 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden group">
                            <Icon icon="solar:shield-star-bold-duotone" className="w-10 h-10 mb-4 opacity-50" />
                            <h3 className="text-xl font-black tracking-tighter mb-2 italic">Elite Tier</h3>
                            <p className="text-xs text-gray-300 dark:text-emerald-50 font-medium leading-relaxed italic">Your account is fully verified. You have access to premium catalog features.</p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-8 lg:p-12 shadow-sm space-y-10">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <Icon icon="solar:shop-2-bold-duotone" className="w-6 h-6 text-emerald-500" />
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 italic">Core Information</h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em] px-1 italic">Shop Name</label>
                                        <input name="shop_name" value={formData.shop_name} onChange={handleChange}
                                            className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl px-6 py-4 text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em] px-1 italic">Contact Registry</label>
                                        <input name="phone" value={formData.phone} onChange={handleChange}
                                            className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl px-6 py-4 text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em] px-1 italic">Public Archives (Description)</label>
                                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4"
                                        className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all resize-none"
                                    ></textarea>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em] px-1 italic">Physical Coordinates (Address)</label>
                                    <input name="address" value={formData.address} onChange={handleChange}
                                        className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl px-6 py-4 text-sm font-bold text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500/50 transition-all" />
                                </div>
                            </div>

                            <div className="pt-6 flex justify-end">
                                <button type="submit" disabled={saving}
                                    className="px-10 py-4 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all duration-300 disabled:opacity-50 flex items-center gap-3">
                                    {saving ? <Icon icon="solar:refresh-linear" className="w-5 h-5 animate-spin" /> : <Icon icon="solar:check-read-bold-duotone" className="w-5 h-5" />}
                                    Sync Configuration
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {activeTab === 'security' && (
                <div className="bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[40px] p-12 shadow-sm flex flex-col items-center justify-center py-32 text-center opacity-30">
                    <Icon icon="solar:lock-password-bold-duotone" className="w-20 h-20 mb-6" />
                    <p className="text-sm font-black uppercase tracking-[0.3em]">Security Terminal Offline</p>
                    <p className="text-xs font-bold mt-2">Authentication protocols are handled by the main core.</p>
                </div>
            )}
        </div>
    );
}

