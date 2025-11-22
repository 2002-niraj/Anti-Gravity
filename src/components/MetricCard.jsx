import React from 'react';

const MetricCard = ({ label, value, icon: Icon, color = "text-blue-500" }) => {
    return (
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-zinc-800 flex items-center space-x-4 transition-colors">
            <div className={`p-3 rounded-full bg-slate-50 dark:bg-zinc-800 ${color}`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
                <p className="text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
            </div>
        </div>
    );
};

export default MetricCard;
