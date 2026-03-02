import { Icon } from '@iconify/react';

export default function StatCard({ title, value, trend, icon, trendUp = true, color = 'emerald' }) {
    const colorClasses = {
        emerald: 'from-emerald-500 to-teal-600 shadow-emerald-500/20 text-emerald-500',
        sky: 'from-sky-500 to-indigo-600 shadow-sky-500/20 text-sky-500',
        amber: 'from-amber-500 to-orange-600 shadow-amber-500/20 text-amber-500',
        rose: 'from-rose-500 to-pink-600 shadow-rose-500/20 text-rose-500'
    };

    const activeColor = colorClasses[color] || colorClasses.emerald;

    return (
        <div className="relative bg-white/70 dark:bg-gray-800/40 backdrop-blur-xl border border-gray-100 dark:border-gray-700/50 rounded-[32px] p-6 shadow-sm overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${activeColor.split(' ').slice(0, 2).join(' ')} opacity-5 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity`} />

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeColor.split(' ').slice(0, 2).join(' ')} text-white flex items-center justify-center shadow-lg ${activeColor.split(' ')[2]} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <Icon icon={icon} className="w-6 h-6" />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1.5 text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full ${trendUp ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'} dark:bg-opacity-20`}>
                        <Icon icon={trendUp ? "solar:trend-up-bold" : "solar:trend-down-bold"} className="w-3.5 h-3.5" />
                        {trend}%
                    </div>
                )}
            </div>

            <div className="relative z-10">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 mb-1.5 italic">{title}</h3>
                <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">{value}</p>
                </div>
            </div>
        </div>
    );
}

