import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // User Details/Edit State
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/v1/admin/users', {
                params: { search, role: roleFilter, status: statusFilter, page }
            });
            setUsers(data.data.data);
            setTotalPages(data.data.last_page);
        } catch (error) {
            toast.error('Failed to load user entities');
        } finally {
            setLoading(false);
        }
    };

    const fetchUserDetails = async (id) => {
        try {
            const { data } = await api.get(`/api/v1/admin/users/${id}`);
            setSelectedUser(data.data);
            setShowModal(true);
        } catch (error) {
            toast.error("Failed to retrieve entity intelligence");
        }
    };

    const handleStatusChange = async (userId, newStatus) => {
        setUpdatingStatus(true);
        try {
            await api.patch(`/api/v1/admin/users/${userId}/status`, { status: newStatus });
            toast.success(`Entity synchronized to ${newStatus}`);
            if (selectedUser?.id === userId) {
                const { data } = await api.get(`/api/v1/admin/users/${userId}`);
                setSelectedUser(data.data);
            }
            fetchUsers();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Status transition failed');
        } finally {
            setUpdatingStatus(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchUsers();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [search, roleFilter, statusFilter, page]);

    const getRoleStyle = (role) => {
        switch (role?.toLowerCase()) {
            case 'super_admin': return 'text-violet-400 bg-violet-400/10 border-violet-400/20';
            case 'admin': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            case 'user': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'vendor': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'active': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'suspended': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'banned': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    if (loading && page === 1 && users.length === 0) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center">
                <Icon icon="solar:users-group-two-rounded-bold-duotone" className="w-16 h-16 text-indigo-500/20 animate-spin-slow mb-6" />
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-1/3 rounded-full animate-marquee"></div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500/40 mt-6 italic">Indexing Entity Manifest</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-32">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shadow-2xl shadow-indigo-500/5">
                            <Icon icon="solar:users-group-two-rounded-bold-duotone" className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Entity <span className="text-indigo-500">Registry</span></h1>
                            <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mt-1 italic">Authorized personnel and client base identification portal.</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <Icon icon="solar:magnifer-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
                        <input
                            type="text"
                            placeholder="SEARCH ENTITY..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-16 pr-8 text-[11px] font-black italic text-white focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 w-full md:w-80 placeholder-white/10 transition-all uppercase tracking-widest"
                        />
                    </div>

                    <div className="relative flex-1 md:flex-none">
                        <Icon icon="solar:filter-bold-duotone" className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 pointer-events-none" />
                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-16 pr-12 text-[11px] font-black italic text-white focus:outline-none focus:border-indigo-500/50 appearance-none w-full md:w-56 cursor-pointer uppercase tracking-widest"
                        >
                            <option className="bg-[#0A0A0A]" value="all">Role Logic: Global</option>
                            <option className="bg-[#0A0A0A] text-emerald-400" value="user">Clients</option>
                            <option className="bg-[#0A0A0A] text-amber-400" value="vendor">Merchants</option>
                            <option className="bg-[#0A0A0A] text-blue-400" value="admin">Administrators</option>
                            <option className="bg-[#0A0A0A] text-violet-400" value="super_admin">High Council</option>
                        </select>
                        <Icon icon="solar:alt-arrow-down-bold-duotone" className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* List Section */}
            <div className="bg-[#0D0D0D] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-3xl relative backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.01]">
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Entity Identification</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Authorization Level</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Current State</th>
                                <th className="py-8 px-10 text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic text-right">Ops</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.03]">
                            {users.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="4" className="py-24 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-20">
                                            <Icon icon="solar:ghost-bold-duotone" className="w-16 h-16" />
                                            <p className="text-xs font-black uppercase tracking-[0.3em] italic">No entity signals detected in current frequency.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                            {users.map(user => (
                                <tr key={user.id} className="group hover:bg-white/[0.02] transition-all cursor-pointer" onClick={() => fetchUserDetails(user.id)}>
                                    <td className="py-7 px-10">
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:border-indigo-500/30 transition-all overflow-hidden relative">
                                                {user.avatar ? (
                                                    <img src={`/storage/${user.avatar}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                                                ) : (
                                                    <span className="text-xl font-black italic">{user.name.charAt(0)}</span>
                                                )}
                                                <div className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-lg font-black text-white uppercase italic tracking-tighter group-hover:text-indigo-400 transition-colors">{user.name}</span>
                                                <span className="text-[10px] text-white/20 font-mono tracking-widest uppercase">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="py-7 px-10">
                                        <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-2xl transition-all ${getRoleStyle(user.role)}`}>
                                            {user.role?.replace('_', ' ')}
                                        </span>
                                    </td>

                                    <td className="py-7 px-10">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse' : 'bg-rose-500 shadow-lg shadow-rose-500/50'}`} />
                                            <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${getStatusStyle(user.status)}`}>
                                                {user.status || 'ACTIVE'}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="py-7 px-10 text-right">
                                        <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-white/20 group-hover:text-white group-hover:bg-indigo-500 group-hover:border-indigo-500 flex items-center justify-center transition-all shadow-xl active:scale-90 ml-auto group/btn">
                                            <Icon icon="solar:shield-keyhole-bold-duotone" className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="border-t border-white/5 p-8 flex items-center justify-between bg-white/[0.01]">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">REGISTRY SCAN: SECTOR {page} OF {totalPages}</p>
                        <div className="flex gap-4">
                            <button
                                disabled={page === 1}
                                onClick={(e) => { e.stopPropagation(); setPage(p => p - 1); }}
                                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed hover:bg-white/10 transition-all active:scale-95"
                            >
                                <Icon icon="solar:alt-arrow-left-bold-duotone" className="w-6 h-6" />
                            </button>
                            <button
                                disabled={page === totalPages}
                                onClick={(e) => { e.stopPropagation(); setPage(p => p + 1); }}
                                className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed hover:bg-white/10 transition-all active:scale-95"
                            >
                                <Icon icon="solar:alt-arrow-right-bold-duotone" className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Entity Intelligence Modal */}
            {showModal && selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-[#050505]/98 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowModal(false)} />

                    <div className="relative w-full max-w-4xl bg-[#0F0F0F] border border-white/10 rounded-[3.5rem] shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-12 duration-700">
                        {/* Modal Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-indigo-500/5 to-transparent">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                                    <Icon icon="solar:shield-user-bold-duotone" className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter italic uppercase">Entity Documentation</h2>
                                    <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.5em] mt-1 italic">SEC_CLEARANCE: {selectedUser.role?.split('_')[0].toUpperCase()} // ID: #{selectedUser.id}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-rose-500/10 hover:text-rose-500 text-white/20 flex items-center justify-center transition-all active:scale-90"
                            >
                                <Icon icon="solar:close-circle-bold-duotone" className="w-7 h-7" />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="p-12 space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                {/* Profile Vector */}
                                <div className="space-y-8 flex flex-col items-center">
                                    <div className="w-48 h-48 rounded-[3rem] bg-indigo-500/5 border border-indigo-500/20 p-2 relative overflow-hidden">
                                        <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-white/5">
                                            {selectedUser.avatar ? (
                                                <img src={`/storage/${selectedUser.avatar}`} className="w-full h-full object-cover" alt="" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-6xl font-black text-white/10 italic">
                                                    {selectedUser.name.charAt(0)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-center space-y-2">
                                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${getRoleStyle(selectedUser.role)}`}>
                                            {selectedUser.role?.replace('_', ' ')}
                                        </span>
                                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic mt-4">JOINED_MKTPLANE</p>
                                        <p className="text-xs font-black text-white italic">{new Date(selectedUser.created_at).toLocaleDateString().toUpperCase()}</p>
                                    </div>
                                </div>

                                {/* Information Matrix */}
                                <div className="md:col-span-2 space-y-10">
                                    <div className="grid grid-cols-2 gap-8">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">DESIGNATION</p>
                                            <p className="text-white font-black italic uppercase text-lg tracking-tighter">{selectedUser.name}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">COMM_CHANNEL</p>
                                            <p className="text-indigo-400 font-mono text-sm group group-hover:bg-indigo-500/10 cursor-pointer">{selectedUser.email}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">ACTIVITY_METRIC</p>
                                            <p className="text-white font-black italic uppercase text-lg tracking-tighter">{selectedUser.orders_count || 0} Transactions</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 italic mb-1">CURRENT_STATE</p>
                                            <p className={`text-lg font-black italic uppercase tracking-widest ${getStatusStyle(selectedUser.status).split(' ')[0]}`}>
                                                {selectedUser.status || 'ACTIVE'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Authorization Overrides */}
                                    <div className="pt-10 border-t border-white/5 space-y-6">
                                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Authorization Overrides</p>
                                        <div className="flex flex-wrap gap-4">
                                            {selectedUser.role !== 'super_admin' && (
                                                <>
                                                    {selectedUser.status !== 'active' && (
                                                        <button
                                                            onClick={() => handleStatusChange(selectedUser.id, 'active')}
                                                            disabled={updatingStatus}
                                                            className="px-6 h-14 rounded-2xl bg-emerald-500 text-white font-black text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 active:scale-95"
                                                        >
                                                            <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5" />
                                                            Restore Authorization
                                                        </button>
                                                    )}
                                                    {selectedUser.status !== 'suspended' && (
                                                        <button
                                                            onClick={() => handleStatusChange(selectedUser.id, 'suspended')}
                                                            disabled={updatingStatus}
                                                            className="px-6 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-black text-[10px] uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all flex items-center gap-3 active:scale-95"
                                                        >
                                                            <Icon icon="solar:shield-warning-bold-duotone" className="w-5 h-5" />
                                                            Suspend Privileges
                                                        </button>
                                                    )}
                                                    {selectedUser.status !== 'banned' && (
                                                        <button
                                                            onClick={() => handleStatusChange(selectedUser.id, 'banned')}
                                                            disabled={updatingStatus}
                                                            className="px-6 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 font-black text-[10px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all flex items-center gap-3 active:scale-95"
                                                        >
                                                            <Icon icon="solar:close-circle-bold-duotone" className="w-5 h-5" />
                                                            Ban Termination
                                                        </button>
                                                    )}
                                                </>
                                            )}
                                            {selectedUser.role === 'super_admin' && (
                                                <div className="w-full p-6 bg-violet-500/5 border border-violet-500/20 rounded-3xl flex items-center gap-4">
                                                    <Icon icon="solar:crown-minimalistic-bold-duotone" className="w-10 h-10 text-violet-500" />
                                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-400 italic">High Council Entities are immutable via localized terminals.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-10 border-t border-white/5 bg-white/[0.01] flex justify-between items-center px-12">
                            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/10 italic">END_OF_DOCUMENT // SYSTEM_ARCHIVE_AUTO_COMMIT</p>
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-10 h-14 rounded-2xl bg-white/5 text-white/40 font-black text-[10px] uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all border border-white/5"
                            >
                                Close Intelligence
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
