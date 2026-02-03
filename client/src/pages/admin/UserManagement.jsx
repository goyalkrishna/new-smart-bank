import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, MoreVertical, Ban, Lock, Unlock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/auth/users');
            setUsers(res.data.data);
            setFilteredUsers(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        let result = users;
        if (search) {
            result = result.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
        }
        if (filter !== 'all') {
            result = result.filter(u => u.status === filter);
        }
        setFilteredUsers(result);
    }, [search, filter, users]);

    const handleStatusChange = async (id, newStatus) => {
        try {
            await axios.patch(`http://localhost:5000/api/admin/users/${id}/status`, { status: newStatus });
            fetchUsers();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-white">User Directory</h1>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-cyber-slate border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-cyber-purple w-64"
                        />
                    </div>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-cyber-slate border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyber-purple"
                    >
                        <option value="all">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Frozen">Frozen</option>
                        <option value="Blocked">Blocked</option>
                    </select>
                </div>
            </div>

            <div className="glass-panel overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 text-gray-400 text-sm uppercase">
                            <th className="p-4">User</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">KYC</th>
                            <th className="p-4">Joined</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-gray-300">
                        {filteredUsers.map((user) => (
                            <motion.tr
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                key={user._id}
                                className="hover:bg-white/5 transition-colors"
                            >
                                <td className="p-4">
                                    <div className="font-medium text-white">{user.name}</div>
                                    <div className="text-sm text-gray-500">{user.email}</div>
                                </td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded text-xs bg-gray-700 text-gray-300 uppercase">{user.role}</span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                                            user.status === 'Frozen' ? 'bg-blue-500/20 text-blue-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {user.status || 'Active'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-1">
                                        {user.kycStatus === 'approved' && <CheckCircle size={14} className="text-cyber-green" />}
                                        <span className={`text-sm capitalize ${user.kycStatus === 'approved' ? 'text-cyber-green' :
                                                user.kycStatus === 'rejected' ? 'text-red-400' : 'text-yellow-400'
                                            }`}>
                                            {user.kycStatus}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 text-sm">{new Date(user.createdAt).toLocaleDateString()}</td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        {user.role !== 'admin' && (
                                            <>
                                                {user.status === 'Frozen' ? (
                                                    <button
                                                        onClick={() => handleStatusChange(user._id, 'Active')}
                                                        className="p-2 bg-green-500/10 text-green-400 rounded hover:bg-green-500/20"
                                                        title="Unfreeze"
                                                    >
                                                        <Unlock size={16} />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleStatusChange(user._id, 'Frozen')}
                                                        className="p-2 bg-blue-500/10 text-blue-400 rounded hover:bg-blue-500/20"
                                                        title="Freeze"
                                                    >
                                                        <Lock size={16} />
                                                    </button>
                                                )}

                                                {user.status === 'Blocked' ? (
                                                    <button
                                                        onClick={() => handleStatusChange(user._id, 'Active')}
                                                        className="p-2 bg-green-500/10 text-green-400 rounded hover:bg-green-500/20"
                                                        title="Unblock"
                                                    >
                                                        <CheckCircle size={16} />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleStatusChange(user._id, 'Blocked')}
                                                        className="p-2 bg-red-500/10 text-red-400 rounded hover:bg-red-500/20"
                                                        title="Block"
                                                    >
                                                        <Ban size={16} />
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
