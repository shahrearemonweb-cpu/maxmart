import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminSettings = () => {
    const [settings, setSettings] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('foundation');

    const fetchSettings = async () => {
        setLoading(true);
        try {
            const response = await api.get('/api/v1/admin/settings');
            const settingsObj = {};
            response.data.data.forEach(s => settingsObj[s.key] = s.value);
            setSettings(settingsObj);
        } catch (error) {
            toast.error("Failed to decrypt system parameters");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.post('/api/v1/admin/settings', settings);
            toast.success("System configurations synchronized");
        } catch (error) {
            toast.error("Deployment stalled: protocol error");
        } finally {
            setSaving(false);
        }
    };

    const tabs = [
        { id: 'foundation', label: 'Foundation', icon: 'solar:square-academic-cap-bold-duotone' },
        { id: 'economics', label: 'Economics', icon: 'solar:banknote-bold-duotone' },
        { id: 'security', label: 'Security', icon: 'solar:shield-keyhole-bold-duotone' },
        { id: 'social', label: 'Social', icon: 'solar:link-bold-duotone' }
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:settings-bold-duotone" className="w-16 h-16 text-slate-500/20 animate-spin-slow mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500/40 mt-6 italic">Decrypting Core Heuristics</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-500/10 flex items-center justify-center text-slate-500 shadow-2xl shadow-slate-500/5">
                            <Icon icon="solar:settings-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Platform <span className="text-slate-500">Orchestration</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Fine-tuning core variables and global ecosystem parameters.</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="h-14 px-8 rounded-2xl bg-white text-black font-black text-[11px] uppercase tracking-[0.2em] hover:bg-slate-500 hover:text-white transition-all shadow-2xl shadow-white/5 active:scale-95 flex items-center gap-3 disabled:opacity-50 group px-10"
                >
                    {saving ? (
                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-5 h-5 animate-spin" />
                    ) : (
                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5 group-hover:scale-125 transition-transform" />
                    )}
                    Deploy Configuration
                </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-4 border-b border-white/5 pb-8">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-8 h-14 rounded-2xl flex items-center gap-3 transition-all font-black text-[10px] uppercase tracking-[0.2em] ${activeTab === tab.id
                                ? 'bg-white/5 text-white border border-white/10 shadow-2xl'
                                : 'text-white/20 hover:text-white/40'
                            }`}
                    >
                        <Icon icon={tab.icon} className={`w-5 h-5 ${activeTab === tab.id ? 'text-slate-500' : 'text-current'}`} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Config Grids */}
            <div className="space-y-12 animate-in fade-in duration-700">
                {activeTab === 'foundation' && (
                    <div className="bg-[#0D0D0D] border border-white/5 rounded-[3rem] p-12 space-y-12 relative overflow-hidden group">
                        <div className="absolute -right-10 -top-10 w-64 h-64 bg-slate-500 opacity-[0.02] blur-[100px] rounded-full group-hover:opacity-[0.05] transition-opacity" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500/50 italic border-l-2 border-slate-500 pl-6">Core Foundation Logic</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Marketplace Designation</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:home-2-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-slate-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        value={settings.site_name || ''}
                                        onChange={e => handleChange('site_name', e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-slate-500/50 focus:ring-4 focus:ring-slate-500/10 transition-all uppercase tracking-widest"
                                        placeholder="NEXMART_CORE_v1"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Base Currency ISO</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:dollar-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-slate-500 transition-colors w-5 h-5" />
                                    <input
                                        type="text"
                                        value={settings.currency || ''}
                                        onChange={e => handleChange('currency', e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-slate-500/50 focus:ring-4 focus:ring-slate-500/10 transition-all uppercase tracking-widest"
                                        placeholder="USD"
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-2 space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Meta Optimization Directive (Description)</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:document-text-bold-duotone" className="absolute left-6 top-6 text-white/10 group-focus-within/input:text-slate-500 transition-colors w-5 h-5" />
                                    <textarea
                                        rows="4"
                                        value={settings.site_description || ''}
                                        onChange={e => handleChange('site_description', e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-3xl p-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-slate-500/50 focus:ring-4 focus:ring-slate-500/10 transition-all uppercase tracking-widest resize-none"
                                        placeholder="GLOBAL_COMMERCE_HUB..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'economics' && (
                    <div className="bg-[#0D0D0D] border border-white/5 rounded-[3rem] p-12 space-y-12 relative overflow-hidden group">
                        <div className="absolute -right-10 -top-10 w-64 h-64 bg-emerald-500 opacity-[0.02] blur-[100px] rounded-full group-hover:opacity-[0.05] transition-opacity" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-500/50 italic border-l-2 border-emerald-500 pl-6">Economic Flow Parameters</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Base Transaction Commission (%)</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:chart-2-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-emerald-500 transition-colors w-5 h-5" />
                                    <input
                                        type="number"
                                        value={settings.commission_rate || ''}
                                        onChange={e => handleChange('commission_rate', e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all uppercase tracking-widest"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">Min Withdrawal Threshold</label>
                                <div className="relative group/input">
                                    <Icon icon="solar:safe-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-emerald-500 transition-colors w-5 h-5" />
                                    <input
                                        type="number"
                                        value={settings.min_payout || ''}
                                        onChange={e => handleChange('min_payout', e.target.value)}
                                        className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-sm font-black italic focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all uppercase tracking-widest"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="bg-[#0D0D0D] border border-white/5 rounded-[3rem] p-12 space-y-12 relative overflow-hidden group">
                        <div className="absolute -right-10 -top-10 w-64 h-64 bg-rose-500 opacity-[0.02] blur-[100px] rounded-full group-hover:opacity-[0.05] transition-opacity" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-rose-500/50 italic border-l-2 border-rose-500 pl-6">Platform Security Protocols</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="flex items-center justify-between p-8 bg-white/[0.01] border border-white/5 rounded-[2.5rem]">
                                <div className="space-y-1">
                                    <h3 className="text-sm font-black text-white italic uppercase tracking-tighter">Maintenance Mode</h3>
                                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Restrict global storefront access</p>
                                </div>
                                <button
                                    onClick={() => handleChange('maintenance_mode', settings.maintenance_mode === 'on' ? 'off' : 'on')}
                                    className={`w-16 h-8 rounded-full transition-all relative ${settings.maintenance_mode === 'on' ? 'bg-rose-500 shadow-lg shadow-rose-500/20' : 'bg-white/5'}`}
                                >
                                    <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${settings.maintenance_mode === 'on' ? 'right-1' : 'left-1'}`} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between p-8 bg-white/[0.01] border border-white/5 rounded-[2.5rem]">
                                <div className="space-y-1">
                                    <h3 className="text-sm font-black text-white italic uppercase tracking-tighter">Auto Vendor Approval</h3>
                                    <p className="text-[9px] font-black text-white/20 uppercase tracking-widest">Bypass manual merchant screening</p>
                                </div>
                                <button
                                    onClick={() => handleChange('auto_vendor_approval', settings.auto_vendor_approval === 'on' ? 'off' : 'on')}
                                    className={`w-16 h-8 rounded-full transition-all relative ${settings.auto_vendor_approval === 'on' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20' : 'bg-white/5'}`}
                                >
                                    <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${settings.auto_vendor_approval === 'on' ? 'right-1' : 'left-1'}`} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'social' && (
                    <div className="bg-[#0D0D0D] border border-white/5 rounded-[3rem] p-12 space-y-12 relative overflow-hidden group">
                        <div className="absolute -right-10 -top-10 w-64 h-64 bg-indigo-500 opacity-[0.02] blur-[100px] rounded-full group-hover:opacity-[0.05] transition-opacity" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500/50 italic border-l-2 border-indigo-500 pl-6">Communication Vectors</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {[
                                { id: 'facebook_url', label: 'FB_DATALINK', icon: 'solar:share-bold-duotone' },
                                { id: 'twitter_url', label: 'TW_DATALINK', icon: 'solar:share-bold-duotone' },
                                { id: 'instagram_url', label: 'IG_DATALINK', icon: 'solar:share-bold-duotone' },
                                { id: 'contact_email', label: 'SECURE_EMAIL', icon: 'solar:letter-bold-duotone' }
                            ].map(vector => (
                                <div key={vector.id} className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 px-1 italic">{vector.label}</label>
                                    <div className="relative group/input">
                                        <Icon icon={vector.icon} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/10 group-focus-within/input:text-indigo-500 transition-colors w-5 h-5" />
                                        <input
                                            type="text"
                                            value={settings[vector.id] || ''}
                                            onChange={e => handleChange(vector.id, e.target.value)}
                                            className="w-full bg-white/[0.02] border border-white/5 rounded-3xl py-6 pl-16 pr-8 text-white text-[11px] font-mono italic focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all tracking-widest"
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="pt-24 flex justify-center">
                <p className="text-[10px] font-black uppercase tracking-[0.8em] text-white/5 italic">GLOBAL_PROTOCOL_STABLE // SYSTEM_ID: 0x98A2B</p>
            </div>
        </div>
    );
};

export default AdminSettings;
