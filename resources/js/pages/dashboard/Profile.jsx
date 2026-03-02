import { useState } from 'react';
import api from '../../api/axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';
import { useUserDashboard } from '../../context/UserDashboardContext';

export default function Profile() {
    const { user, refreshProfile } = useUserDashboard();

    const [profile, setProfile] = useState({
        name: user?.name ?? '',
        email: user?.email ?? '',
        phone: user?.phone ?? '',
    });
    const [pwdForm, setPwdForm] = useState({ current_password: '', password: '', password_confirmation: '' });
    const [saving, setSaving] = useState(false);
    const [pwdSaving, setPwdSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('info');

    const handleProfileSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/api/v1/user/profile', profile);
            await refreshProfile();
            toast.success('Profile updated!');
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Failed to update profile');
        } finally { setSaving(false); }
    };

    const handlePasswordSave = async (e) => {
        e.preventDefault();
        if (pwdForm.password !== pwdForm.password_confirmation) {
            toast.error('Passwords do not match');
            return;
        }
        setPwdSaving(true);
        try {
            await api.post('/api/v1/user/change-password', pwdForm);
            toast.success('Password changed successfully!');
            setPwdForm({ current_password: '', password: '', password_confirmation: '' });
        } catch (err) {
            toast.error(err.response?.data?.message ?? 'Failed to change password');
        } finally { setPwdSaving(false); }
    };

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const fd = new FormData();
        fd.append('avatar', file);
        try {
            await api.post('/api/v1/user/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
            await refreshProfile();
            toast.success('Avatar updated!');
        } catch {
            toast.error('Failed to update avatar');
        }
    };

    return (
        <div className="space-y-5 max-w-2xl">
            <h1 className="text-2xl font-black text-gray-800 dark:text-white">Profile Settings</h1>

            {/* Avatar */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm p-6">
                <div className="flex items-center gap-5">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-lg overflow-hidden">
                            {user?.avatar
                                ? <img src={`/storage/${user.avatar}`} alt="" className="w-full h-full object-cover" />
                                : user?.name?.[0]?.toUpperCase()
                            }
                        </div>
                        <label htmlFor="avatar-upload" className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center cursor-pointer hover:bg-violet-700 transition-colors shadow-md">
                            <Icon icon="solar:camera-bold" className="w-3.5 h-3.5 text-white" />
                        </label>
                        <input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                    </div>
                    <div>
                        <p className="font-bold text-gray-800 dark:text-white text-lg">{user?.name}</p>
                        <p className="text-sm text-gray-400">{user?.email}</p>
                        <p className="text-xs text-violet-500 mt-1 font-semibold">{user?.loyalty_points?.toLocaleString()} loyalty points</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-gray-100 dark:bg-white/10 rounded-xl p-1">
                {['info', 'password'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${activeTab === tab ? 'bg-white dark:bg-gray-800 text-violet-600 dark:text-violet-400 shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                        {tab === 'info' ? 'Personal Info' : 'Change Password'}
                    </button>
                ))}
            </div>

            {activeTab === 'info' && (
                <form onSubmit={handleProfileSave} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                        <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} required
                            className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-4 py-3 text-sm font-medium dark:text-white focus:outline-none focus:border-violet-400 transition-colors" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                        <input type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} required
                            className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-4 py-3 text-sm font-medium dark:text-white focus:outline-none focus:border-violet-400 transition-colors" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Phone Number</label>
                        <input type="tel" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                            placeholder="+1 (555) 000-0000"
                            className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-4 py-3 text-sm font-medium dark:text-white focus:outline-none focus:border-violet-400 transition-colors" />
                    </div>
                    <button type="submit" disabled={saving}
                        className="w-full py-3 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                        {saving && <Icon icon="solar:spinner-linear" className="w-4 h-4 animate-spin" />}
                        Save Changes
                    </button>
                </form>
            )}

            {activeTab === 'password' && (
                <form onSubmit={handlePasswordSave} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm p-6 space-y-4">
                    {[
                        { key: 'current_password', label: 'Current Password', placeholder: '••••••••' },
                        { key: 'password', label: 'New Password', placeholder: 'Min. 8 characters' },
                        { key: 'password_confirmation', label: 'Confirm New Password', placeholder: 'Repeat new password' },
                    ].map(f => (
                        <div key={f.key}>
                            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">{f.label}</label>
                            <input type="password" value={pwdForm[f.key]} onChange={e => setPwdForm(p => ({ ...p, [f.key]: e.target.value }))}
                                placeholder={f.placeholder} required
                                className="w-full bg-gray-50 dark:bg-white/10 border border-gray-200 dark:border-white/20 rounded-xl px-4 py-3 text-sm font-medium dark:text-white focus:outline-none focus:border-violet-400 transition-colors" />
                        </div>
                    ))}
                    <button type="submit" disabled={pwdSaving}
                        className="w-full py-3 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                        {pwdSaving && <Icon icon="solar:spinner-linear" className="w-4 h-4 animate-spin" />}
                        Update Password
                    </button>
                </form>
            )}
        </div>
    );
}
