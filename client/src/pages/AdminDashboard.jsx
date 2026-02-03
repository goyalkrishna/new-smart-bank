import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    LineChart, Line, CartesianGrid
} from 'recharts';
import { Users, Activity, DollarSign, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalUsers: 0, totalTransactions: 0, totalVolume: 0 });

    // Mock data for charts since we don't have historical aggregation backend yet
    const startData = [
        { name: 'Mon', volume: 4000 },
        { name: 'Tue', volume: 3000 },
        { name: 'Wed', volume: 2000 },
        { name: 'Thu', volume: 2780 },
        { name: 'Fri', volume: 1890 },
        { name: 'Sat', volume: 2390 },
        { name: 'Sun', volume: 3490 },
    ];

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/admin/stats');
                setStats(res.data.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchStats();
    }, []);

    const StatCard = ({ icon: Icon, label, value, color }) => (
        <div className="glass-panel p-6 neon-border">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-400 text-sm uppercase">{label}</p>
                    <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
                </div>
                <div className={`p-3 rounded-lg bg-${color}-500/20 text-${color}-400`}>
                    <Icon size={24} />
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={Users} label="Total Users" value={stats.totalUsers} color="blue" />
                <StatCard icon={Activity} label="Total Transactions" value={stats.totalTransactions} color="purple" />
                <StatCard icon={DollarSign} label="Volume Traded" value={`$${stats.totalVolume?.toLocaleString()}`} color="green" />
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="text-cyber-green" /> Transaction Volume (Weekly)
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={startData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1E1E2C', border: '1px solid #333' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="volume" fill="#00FF9C" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <Users className="text-cyber-blue" /> User Growth
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={startData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1E1E2C', border: '1px solid #333' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Line type="monotone" dataKey="volume" stroke="#2DE2E6" strokeWidth={2} dot={{ fill: '#2DE2E6' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
