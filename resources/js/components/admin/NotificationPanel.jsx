import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const NotificationPanel = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const panelRef = useRef(null);

    const fetchNotifications = async () => {
        try {
            const response = await axios.get('/api/v1/admin/notifications');
            setNotifications(response.data.data.notifications);
            setUnreadCount(response.data.data.unreadCount);
        } catch (error) {
            console.error("Failed to fetch notifications");
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 60000); // Pulse every minute
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (panelRef.current && !panelRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const markAllRead = async () => {
        try {
            await axios.post('/api/v1/admin/notifications/read-all');
            fetchNotifications();
        } catch (error) {
            toast.error("Failed to mark all as read");
        }
    };

    return (
        <div className="relative" ref={panelRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all relative"
            >
                <Icon icon="solar:bell-bold-duotone" className="w-6 h-6" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center text-[8px] text-white font-black animate-pulse">
                        {unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute top-16 right-0 w-96 bg-[#111] border border-white/10 rounded-[32px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)] z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Transmission Log</h3>
                        <button onClick={markAllRead} className="text-[10px] font-black uppercase tracking-widest text-[var(--color-brand)] hover:scale-105 transition-transform">
                            Clear All
                        </button>
                    </div>

                    <div className="max-h-[480px] overflow-y-auto scrollbar-none py-2 translate-z-0">
                        {notifications.length > 0 ? notifications.map((note) => (
                            <div key={note.id} className={`p-6 hover:bg-white/5 transition-all relative group ${!note.is_read ? 'bg-white/[0.01]' : 'opacity-40'}`}>
                                {!note.is_read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-[var(--color-brand)] rounded-full shadow-[0_0_10px_var(--color-brand)]" />}
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <Icon
                                            icon={note.type === 'order' ? 'solar:cart-large-bold' : 'solar:danger-bold'}
                                            className={`w-5 h-5 ${note.type === 'order' ? 'text-emerald-400' : 'text-amber-400'}`}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-bold text-white leading-none">{note.title}</p>
                                        <p className="text-xs text-white/40 leading-relaxed">{note.message}</p>
                                        <p className="text-[10px] text-white/20 font-black uppercase tracking-widest pt-2">
                                            {new Date(note.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )) : (
                            <div className="p-12 text-center space-y-4">
                                <Icon icon="solar:ghost-bold" className="w-12 h-12 text-white/5 mx-auto" />
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/20">Frequency Silence</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationPanel;
