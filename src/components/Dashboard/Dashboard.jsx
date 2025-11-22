import React from 'react';
import MetricCard from '../MetricCard';
import { Database, FileText, Save, TrendingUp } from 'lucide-react';

const Dashboard = ({ metrics }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <MetricCard
                label="Input Tokens"
                value={metrics.inputTokens}
                icon={Database}
                color="text-blue-600 dark:text-blue-400"
            />
            <MetricCard
                label="Output Tokens"
                value={metrics.outputTokens}
                icon={FileText}
                color="text-indigo-600 dark:text-indigo-400"
            />
            <MetricCard
                label="Tokens Saved"
                value={metrics.saved}
                icon={Save}
                color="text-green-600 dark:text-green-400"
            />
            <MetricCard
                label="Efficiency"
                value={`${metrics.efficiency}%`}
                icon={TrendingUp}
                color={metrics.efficiency > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400 dark:text-slate-500"}
            />
        </div>
    );
};

export default Dashboard;
