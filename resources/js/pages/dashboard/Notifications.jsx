import { Icon } from '@iconify/react';

// Placeholder notifications — replace with real API data when notification system is built
const SAMPLE = [
    { id: 1, type: 'order', title: 'Order #1042 shipped', body: 'Your order is on its way. Expected delivery: Feb 25.', time: '2h ago', read: false },
    { id: 2, type: 'promo', title: 'Flash Sale — 30% off today!', body: 'Use code FLASH30 at checkout. Ends midnight.', time: '5h ago', read: false },
    { id: 3, type: 'order', title: 'Order #1038 delivered', body: 'Your order has been delivered. Enjoy!', time: '2d ago', read: true },
    { id: 4, type: 'system', title: 'Profile updated successfully', body: 'Your account information was changed.', time: '3d ago', read: true },
];

const TYPE_ICONS = {
    order: { icon: 'solar:box-minimalistic-bold-duotone', bg: 'bg-violet-100 dark:bg-violet-900/40', color: 'text-violet-600 dark:text-violet-400' },
    promo: { icon: 'solar:tag-bold-duotone', bg: 'bg-amber-100 dark:bg-amber-900/40', color: 'text-amber-600 dark:text-amber-400' },
    system: { icon: 'solar:bell-bold-duotone', bg: 'bg-sky-100 dark:bg-sky-900/40', color: 'text-sky-600 dark:text-sky-400' },
};

export default function Notifications() {
    return (
        <div className="space-y-5 max-w-2xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-gray-800 dark:text-white">Notifications</h1>
                    <p className="text-sm text-gray-400 mt-0.5">{SAMPLE.filter(n => !n.read).length} unread</p>
                </div>
                <button className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline">Mark all read</button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
                <div className="divide-y divide-gray-100 dark:divide-white/10">
                    {SAMPLE.map(notif => {
                        const typeStyle = TYPE_ICONS[notif.type] ?? TYPE_ICONS.system;
                        return (
                            <div key={notif.id} className={`flex gap-4 px-5 py-4 transition-colors hover:bg-gray-50 dark:hover:bg-white/5 ${!notif.read ? 'bg-violet-50/50 dark:bg-violet-900/10' : ''}`}>
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeStyle.bg}`}>
                                    <Icon icon={typeStyle.icon} className={`w-5 h-5 ${typeStyle.color}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className={`text-sm font-bold ${notif.read ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white'}`}>{notif.title}</p>
                                        {!notif.read && <span className="w-2 h-2 rounded-full bg-violet-500 flex-shrink-0 mt-1.5" />}
                                    </div>
                                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{notif.body}</p>
                                    <p className="text-[10px] text-gray-400 mt-1.5 font-medium">{notif.time}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-500/20 rounded-2xl p-4 flex items-start gap-3">
                <Icon icon="solar:info-circle-bold-duotone" className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">Real-time notifications via WebSockets (Laravel Echo + Pusher) can be connected here in future sprints.</p>
            </div>
        </div>
    );
}
