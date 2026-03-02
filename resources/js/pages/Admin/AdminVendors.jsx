import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminVendors = () => {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchVendors = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/v1/admin/vendors', {
                params: { search, status: statusFilter, page }
            });
            setVendors(data.data.data);
            setTotalPages(data.data.last_page);
        } catch (error) {
            toast.error('Failed to load vendors');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchVendors();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [search, statusFilter, page]);

    const [selectedVendor, setSelectedVendor] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editForm, setEditForm] = useState({
        shop_name: '',
        description: '',
        phone: '',
        address: '',
        commission_rate: 0,
        is_featured: false
    });

    const handleToggleFeatured = async (vendorId) => {
        try {
            await api.post(`/api/v1/admin/vendors/${vendorId}/toggle-featured`);
            toast.success('Featured status updated');
            fetchVendors();
        } catch (error) {
            toast.error('Failed to update featured status');
        }
    };

    const handleImpersonate = async (vendorId) => {
        try {
            const { data } = await api.post(`/api/v1/admin/vendors/${vendorId}/impersonate`);
            toast.success('Impersonation token generated');
            localStorage.setItem('nexmart-token', data.data.token);
            localStorage.setItem('nexmart-user', JSON.stringify(data.data.user));
            window.open(data.data.redirect_to, '_blank');
        } catch (error) {
            toast.error('Failed to generate impersonation token');
        }
    };

    const handleUpdateVendor = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/api/v1/admin/vendors/${selectedVendor.id}`, editForm);
            toast.success('Vendor updated successfully');
            setShowEditModal(false);
            fetchVendors();
        } catch (error) {
            toast.error('Failed to update vendor');
        }
    };

    const openEditModal = (vendor) => {
        setSelectedVendor(vendor);
        setEditForm({
            shop_name: vendor.shop_name,
            description: vendor.description || '',
            phone: vendor.phone || '',
            address: vendor.address || '',
            commission_rate: vendor.commission_rate || 0,
            is_featured: !!vendor.is_featured
        });
        setShowEditModal(true);
    };

    const openViewModal = async (vendorId) => {
        try {
            const { data } = await api.get(`/api/v1/admin/vendors/${vendorId}`);
            setSelectedVendor(data.data);
            setShowViewModal(true);
        } catch (error) {
            toast.error('Failed to load vendor details');
        }
    };

    const handleStatusChange = async (vendorId, newStatus) => {
        try {
            await api.patch(`/api/v1/admin/vendors/${vendorId}/status`, { status: newStatus });
            toast.success(`Vendor marked as ${newStatus}`);
            fetchVendors();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'active': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'pending': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'suspended': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            case 'rejected': return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                        <Icon icon="solar:shop-bold-duotone" className="w-8 h-8 text-[var(--color-brand)]" />
                        Vendor Management <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full ml-2">v2.1</span>
                    </h1>
                    <p className="text-sm text-white/50 mt-1">Monitor, approve, and manage marketplace sellers.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Icon icon="solar:magnifer-linear" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                            type="text"
                            placeholder="Search vendors..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] w-64 placeholder-white/20 transition-all font-bold"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-2xl py-3 px-6 text-sm text-white font-bold focus:outline-none focus:border-[var(--color-brand)] appearance-none outline-none cursor-pointer"
                    >
                        <option className="bg-[#111]" value="all">All Statuses</option>
                        <option className="bg-[#111] text-emerald-400" value="active">Active</option>
                        <option className="bg-[#111] text-amber-400" value="pending">Pending</option>
                        <option className="bg-[#111] text-rose-400" value="suspended">Suspended</option>
                        <option className="bg-[#111] text-zinc-400" value="rejected">Rejected</option>
                    </select>
                </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden relative">
                {loading && (
                    <div className="absolute inset-0 z-20 bg-[#0A0A0A]/80 backdrop-blur-sm flex items-center justify-center">
                        <Icon icon="solar:refresh-circle-bold-duotone" className="w-10 h-10 text-[var(--color-brand)] animate-spin-slow" />
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Store Info</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Contact</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40 text-center">Featured</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Metrics</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40">Status</th>
                                <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-white/40 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {vendors.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="6" className="py-12 text-center text-white/40 text-sm font-bold">
                                        No vendors found matching criteria.
                                    </td>
                                </tr>
                            )}
                            {vendors.map(vendor => (
                                <tr key={vendor.id} className="group hover:bg-white/[0.02] transition-colors">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0 relative">
                                                {vendor.logo ? (
                                                    <img src={`/storage/${vendor.logo}`} alt="logo" className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-white/30 text-lg font-black">{vendor.shop_name.charAt(0)}</div>
                                                )}
                                                {vendor.is_verified ? (
                                                    <div className="absolute bottom-1 right-1 w-3 h-3 bg-blue-500 rounded-full border border-[#111] flex items-center justify-center">
                                                        <Icon icon="solar:check-read-linear" className="w-2 h-2 text-white" />
                                                    </div>
                                                ) : null}
                                            </div>
                                            <div>
                                                <div className="font-bold text-white text-sm group-hover:text-[var(--color-brand)] transition-colors inline-flex items-center gap-2">
                                                    {vendor.shop_name}
                                                    {vendor.is_featured ? <Icon icon="solar:star-bold" className="text-amber-400 w-3 h-3" /> : null}
                                                </div>
                                                <div className="text-[10px] text-white/40 font-bold tracking-wider">Joined {new Date(vendor.created_at).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-4 px-6 md:w-64 max-w-xs">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-xs text-white/80">
                                                <Icon icon="solar:user-bold-duotone" className="w-4 h-4 text-white/40 flex-shrink-0" />
                                                <span className="truncate">{vendor.user?.name}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-white/60">
                                                <Icon icon="solar:letter-bold-duotone" className="w-4 h-4 text-white/40 flex-shrink-0" />
                                                <span className="truncate">{vendor.user?.email}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-4 px-6 text-center">
                                        <button
                                            onClick={() => handleToggleFeatured(vendor.id)}
                                            className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto transition-all ${vendor.is_featured ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 'bg-white/5 text-white/20 border border-white/10 hover:text-white/40'}`}
                                            title={vendor.is_featured ? 'Unfeature Vendor' : 'Feature Vendor'}
                                        >
                                            <Icon icon={vendor.is_featured ? "solar:star-bold" : "solar:star-linear"} className="w-4 h-4" />
                                        </button>
                                    </td>

                                    <td className="py-4 px-6">
                                        <div className="flex gap-4">
                                            <div className="bg-white/5 rounded-xl px-3 py-2 text-center border border-white/5 min-w-[70px]">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Products</div>
                                                <div className="text-sm font-black text-white">{vendor.products_count}</div>
                                            </div>
                                            <div className="bg-white/5 rounded-xl px-3 py-2 text-center border border-white/5 min-w-[70px]">
                                                <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Orders</div>
                                                <div className="text-sm font-black text-white">{vendor.orders_count}</div>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-dashed ${getStatusStyle(vendor.status)} block w-fit`}>
                                            {vendor.status}
                                        </span>
                                    </td>

                                    <td className="py-4 px-6 text-right">
                                        <div className="flex justify-end gap-2 transition-opacity">
                                            <button onClick={() => openViewModal(vendor.id)} className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white flex items-center justify-center transition-all border border-blue-500/20" title="View Details">
                                                <Icon icon="solar:eye-bold-duotone" className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => openEditModal(vendor)} className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white flex items-center justify-center transition-all border border-indigo-500/20" title="Edit Vendor">
                                                <Icon icon="solar:pen-new-square-bold-duotone" className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => handleImpersonate(vendor.id)} className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 hover:bg-purple-500 hover:text-white flex items-center justify-center transition-all border border-purple-500/20" title="Impersonate Vendor">
                                                <Icon icon="solar:user-hand-up-bold-duotone" className="w-5 h-5" />
                                            </button>

                                            <div className="w-px h-8 bg-white/5 mx-1" />

                                            {vendor.status === 'pending' && (
                                                <>
                                                    <button onClick={() => handleStatusChange(vendor.id, 'active')} className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all border border-emerald-500/20" title="Approve Vendor">
                                                        <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={() => handleStatusChange(vendor.id, 'rejected')} className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all border border-rose-500/20" title="Reject Vendor">
                                                        <Icon icon="solar:close-circle-bold-duotone" className="w-5 h-5" />
                                                    </button>
                                                </>
                                            )}
                                            {vendor.status === 'active' && (
                                                <button onClick={() => handleStatusChange(vendor.id, 'suspended')} className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white flex items-center justify-center transition-all border border-amber-500/20" title="Suspend Vendor">
                                                    <Icon icon="solar:shield-warning-bold-duotone" className="w-5 h-5" />
                                                </button>
                                            )}
                                            {(vendor.status === 'suspended' || vendor.status === 'rejected') && (
                                                <button onClick={() => handleStatusChange(vendor.id, 'active')} className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all border border-emerald-500/20" title="Reactivate Vendor">
                                                    <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="border-t border-white/5 p-4 flex items-center justify-between">
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Page {page} of {totalPages}</p>
                        <div className="flex gap-2">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage(p => p - 1)}
                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Icon icon="solar:alt-arrow-left-linear" className="w-5 h-5" />
                            </button>
                            <button
                                disabled={page === totalPages}
                                onClick={() => setPage(p => p + 1)}
                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Icon icon="solar:alt-arrow-right-linear" className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* View Details Modal */}
            {showViewModal && selectedVendor && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/90 backdrop-blur-xl">
                    <div className="bg-[#111] border border-white/10 rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0">
                                    {selectedVendor.logo ? (
                                        <img src={`/storage/${selectedVendor.logo}`} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-white/20 text-2xl font-black">{selectedVendor.shop_name.charAt(0)}</div>
                                    )}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white">{selectedVendor.shop_name}</h2>
                                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-dashed ${getStatusStyle(selectedVendor.status)} mt-2 inline-block`}>
                                        {selectedVendor.status}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setShowViewModal(false)} className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-rose-500 hover:text-white text-white/40 flex items-center justify-center transition-all">
                                <Icon icon="solar:close-circle-bold" className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 space-y-12">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Total Balance</div>
                                    <div className="text-2xl font-black text-[var(--color-brand)]">${selectedVendor.balance || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Revenue</div>
                                    <div className="text-2xl font-black text-emerald-400">${selectedVendor.total_revenue || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Withdrawn</div>
                                    <div className="text-2xl font-black text-rose-400">${selectedVendor.total_withdrawn || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Products</div>
                                    <div className="text-2xl font-black text-white">{selectedVendor.products_count}</div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-6">
                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-brand)]">Business Profile</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                            <Icon icon="solar:phone-bold-duotone" className="w-6 h-6 text-white/20" />
                                            <div>
                                                <div className="text-[10px] font-black uppercase text-white/40 tracking-wider">Phone Number</div>
                                                <div className="text-sm text-white font-bold">{selectedVendor.phone || 'Not provided'}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                            <Icon icon="solar:map-point-bold-duotone" className="w-6 h-6 text-white/20" />
                                            <div>
                                                <div className="text-[10px] font-black uppercase text-white/40 tracking-wider">Business Address</div>
                                                <div className="text-sm text-white font-bold leading-relaxed">{selectedVendor.address || 'Not provided'}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                            <Icon icon="solar:bill-list-bold-duotone" className="w-6 h-6 text-white/20" />
                                            <div>
                                                <div className="text-[10px] font-black uppercase text-white/40 tracking-wider">Commission Rate</div>
                                                <div className="text-sm text-white font-bold">{selectedVendor.commission_rate || 0}%</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-brand)]">KYC Verification</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <div className="text-[10px] font-black uppercase text-white/40 tracking-wider">Trade License</div>
                                            <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-dashed border-white/10 flex flex-col items-center justify-center group hover:border-[var(--color-brand)] transition-all cursor-pointer overflow-hidden">
                                                {selectedVendor.trade_license ? (
                                                    <img src={`/storage/${selectedVendor.trade_license}`} className="w-full h-full object-cover" />
                                                ) : (
                                                    <>
                                                        <Icon icon="solar:document-bold-duotone" className="w-8 h-8 text-white/10 group-hover:text-[var(--color-brand)] transition-all" />
                                                        <span className="text-[8px] text-white/20 mt-2 font-black">NOT SUBMITTED</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-[10px] font-black uppercase text-white/40 tracking-wider">Owner NID</div>
                                            <div className="aspect-[4/3] rounded-2xl bg-white/5 border border-dashed border-white/10 flex flex-col items-center justify-center group hover:border-[var(--color-brand)] transition-all cursor-pointer overflow-hidden">
                                                {selectedVendor.nid ? (
                                                    <img src={`/storage/${selectedVendor.nid}`} className="w-full h-full object-cover" />
                                                ) : (
                                                    <>
                                                        <Icon icon="solar:card-bold-duotone" className="w-8 h-8 text-white/10 group-hover:text-[var(--color-brand)] transition-all" />
                                                        <span className="text-[8px] text-white/20 mt-2 font-black">NOT SUBMITTED</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Vendor Modal */}
            {showEditModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0A]/90 backdrop-blur-xl">
                    <form onSubmit={handleUpdateVendor} className="bg-[#111] border border-white/10 rounded-[2rem] w-full max-w-2xl shadow-2xl overflow-hidden">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                            <div>
                                <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter mb-2 italic">Sector Archives <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full not-italic">v2.2</span></h1>
                                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mt-1">ID: #{selectedVendor.id}</p>
                            </div>
                            <button type="button" onClick={() => setShowEditModal(false)} className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-rose-500 hover:text-white text-white/40 flex items-center justify-center transition-all">
                                <Icon icon="solar:close-circle-bold" className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Shop Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.shop_name}
                                        onChange={(e) => setEditForm({ ...editForm, shop_name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-[var(--color-brand)] font-bold transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Commission Rate (%)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={editForm.commission_rate}
                                        onChange={(e) => setEditForm({ ...editForm, commission_rate: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-[var(--color-brand)] font-bold transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Featured Status</label>
                                    <div className="flex items-center gap-4 py-3 px-6 bg-white/5 border border-white/10 rounded-2xl">
                                        <button
                                            type="button"
                                            onClick={() => setEditForm({ ...editForm, is_featured: !editForm.is_featured })}
                                            className={`w-12 h-6 rounded-full transition-all relative ${editForm.is_featured ? 'bg-amber-400' : 'bg-white/10'}`}
                                        >
                                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${editForm.is_featured ? 'left-7' : 'left-1'}`} />
                                        </button>
                                        <span className="text-xs text-white font-bold">{editForm.is_featured ? 'Featured Seller' : 'Regular Seller'}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Phone Number</label>
                                    <input
                                        type="text"
                                        value={editForm.phone}
                                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-[var(--color-brand)] font-bold transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Business Address</label>
                                    <textarea
                                        rows="1"
                                        value={editForm.address}
                                        onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-[var(--color-brand)] font-bold transition-all resize-none"
                                    />
                                </div>
                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] font-black uppercase text-white/40 ml-4">Description</label>
                                    <textarea
                                        rows="3"
                                        value={editForm.description}
                                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-[var(--color-brand)] font-bold transition-all resize-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-8 border-t border-white/5 flex gap-4 bg-white/[0.02]">
                            <button type="button" onClick={() => setShowEditModal(false)} className="flex-1 py-4 px-6 rounded-2xl border border-white/10 text-white font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all">
                                Cancel
                            </button>
                            <button type="submit" className="flex-[2] py-4 px-6 rounded-2xl bg-[var(--color-brand)] text-[#111] font-black uppercase tracking-widest text-[10px] hover:opacity-90 transition-all shadow-lg shadow-[var(--color-brand)]/20">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminVendors;
