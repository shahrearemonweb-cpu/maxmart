import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const EMPTY_FORM = { label: 'Home', recipient_name: '', phone: '', line1: '', line2: '', city: '', state: '', zip: '', country: 'US', is_default: false };

export default function Addresses() {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await api.get('/api/v1/user/addresses');
                setAddresses(data);
            } catch { toast.error('Failed to load addresses'); }
            finally { setLoading(false); }
        };
        load();
    }, []);

    const openNew = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
    const openEdit = (addr) => { setEditing(addr); setForm({ ...addr }); setShowModal(true); };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) {
                const { data } = await api.put(`/api/v1/user/addresses/${editing.id}`, form);
                setAddresses(prev => prev.map(a => a.id === editing.id ? data : a));
                toast.success('Address updated');
            } else {
                const { data } = await api.post('/api/v1/user/addresses', form);
                setAddresses(prev => [...prev, data]);
                toast.success('Address added');
            }
            setShowModal(false);
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Failed to save');
        } finally { setSaving(false); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this address?')) return;
        try {
            await api.delete(`/api/v1/user/addresses/${id}`);
            setAddresses(prev => prev.filter(a => a.id !== id));
            toast.success('Address deleted');
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Cannot delete');
        }
    };

    const handleSetDefault = async (id) => {
        try {
            await api.patch(`/api/v1/user/addresses/${id}/set-default`);
            setAddresses(prev => prev.map(a => ({ ...a, is_default: a.id === id })));
            toast.success('Default address updated');
        } catch { toast.error('Failed to update'); }
    };

    if (loading) return <div className="flex justify-center py-16"><div className="w-10 h-10 rounded-full border-4 border-violet-500 border-t-transparent animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-gray-800 dark:text-white">Addresses</h1>
                    <p className="text-sm text-gray-400 mt-0.5">{addresses.length} saved address{addresses.length !== 1 ? 'es' : ''}</p>
                </div>
                <button onClick={openNew}
                    className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-xs font-bold rounded-full hover:bg-violet-700 transition-colors shadow-lg shadow-violet-500/25">
                    <Icon icon="solar:add-circle-bold" className="w-4 h-4" /> Add Address
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {addresses.map(addr => (
                    <div key={addr.id} className={`relative bg-white dark:bg-gray-800 rounded-2xl p-5 border shadow-sm transition-shadow hover:shadow-md ${addr.is_default ? 'border-violet-400 ring-2 ring-violet-400/20' : 'border-gray-100 dark:border-white/10'}`}>
                        {addr.is_default && (
                            <span className="absolute top-4 right-4 text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300">Default</span>
                        )}
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center">
                                <Icon icon="solar:map-point-bold-duotone" className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                            </div>
                            <span className="font-bold text-gray-800 dark:text-white text-sm">{addr.label}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{addr.recipient_name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
                        <p className="text-xs text-gray-400">{addr.city}{addr.state ? `, ${addr.state}` : ''} {addr.zip} · {addr.country}</p>
                        {addr.phone && <p className="text-xs text-gray-400 mt-0.5">{addr.phone}</p>}
                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-white/10">
                            <button onClick={() => openEdit(addr)} className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline">Edit</button>
                            {!addr.is_default && (
                                <>
                                    <button onClick={() => handleSetDefault(addr.id)} className="text-xs font-bold text-gray-400 hover:text-gray-700 dark:hover:text-white hover:underline">Set Default</button>
                                    <button onClick={() => handleDelete(addr.id)} className="text-xs font-bold text-red-400 hover:text-red-600 hover:underline ml-auto">Delete</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}

                {/* Add new card */}
                <button onClick={openNew}
                    className="border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-violet-400 hover:text-violet-500 transition-colors min-h-[160px]">
                    <Icon icon="solar:add-circle-bold-duotone" className="w-8 h-8" />
                    <span className="text-xs font-bold">Add New Address</span>
                </button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                    <form onSubmit={handleSave} className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-lg p-6 space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-lg font-black text-gray-800 dark:text-white">{editing ? 'Edit Address' : 'Add New Address'}</h2>
                            <button type="button" onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                                <Icon icon="solar:close-bold" className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                            </button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Label</label>
                                <input value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} required className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Recipient Name</label>
                                <input value={form.recipient_name} onChange={e => setForm(f => ({ ...f, recipient_name: e.target.value }))} required className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Address Line 1 *</label>
                            <input value={form.line1} onChange={e => setForm(f => ({ ...f, line1: e.target.value }))} required className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Address Line 2</label>
                            <input value={form.line2} onChange={e => setForm(f => ({ ...f, line2: e.target.value }))} className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">City *</label>
                                <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} required className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">State</label>
                                <input value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">ZIP</label>
                                <input value={form.zip} onChange={e => setForm(f => ({ ...f, zip: e.target.value }))} className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-violet-400 dark:text-white transition-colors" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="is_default" checked={form.is_default} onChange={e => setForm(f => ({ ...f, is_default: e.target.checked }))} className="accent-violet-600 w-4 h-4" />
                            <label htmlFor="is_default" className="text-sm font-semibold text-gray-600 dark:text-gray-300">Set as default address</label>
                        </div>
                        <div className="flex gap-3 pt-2">
                            <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 text-sm font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">Cancel</button>
                            <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-violet-600 text-white text-sm font-bold rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                                {saving && <Icon icon="solar:spinner-linear" className="w-4 h-4 animate-spin" />}
                                {editing ? 'Update' : 'Save Address'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
