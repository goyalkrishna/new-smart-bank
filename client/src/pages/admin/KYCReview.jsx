import { useState, useEffect } from 'react';
import axios from 'axios';
import { Check, X, FileText, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const KYCReview = () => {
    const [users, setUsers] = useState([]);

    const fetchPendingKYC = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/auth/users');
            setUsers(res.data.data.filter(u => u.kycStatus === 'pending' && u.role !== 'admin'));
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchPendingKYC();
    }, []);

    const handleKYC = async (userId, action, reason = '') => {
        const endpoint = action === 'approve' ? 'approve' : 'reject';
        try {
            await axios.post(`http://localhost:5000/api/admin/kyc/${endpoint}`, { userId, reason });
            fetchPendingKYC();
        } catch (err) {
            alert('Failed to update KYC');
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-white mb-8">Pending KYC Requests</h1>

            {users.length === 0 ? (
                <div className="text-center py-20 bg-white/5 rounded-xl border border-white/5">
                    <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">No pending KYC verifications</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {users.map(user => (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            key={user._id}
                            className="glass-panel p-6 neon-border relative"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-white text-lg">{user.name}</h3>
                                    <p className="text-sm text-gray-400">{user.email}</p>
                                </div>
                                <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded">Pending</span>
                            </div>

                            <div className="bg-black/40 rounded p-4 mb-6 border border-white/10 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <FileText className="text-cyber-blue" />
                                    <div>
                                        <p className="text-sm text-gray-300">ID_Proof.pdf</p>
                                        <p className="text-xs text-gray-500">2.4 MB</p>
                                    </div>
                                </div>
                                <button className="text-cyber-green hover:underline text-xs">View</button>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => handleKYC(user._id, 'reject', 'Document unclear')}
                                    className="flex items-center justify-center gap-2 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                                >
                                    <X size={16} /> Reject
                                </button>
                                <button
                                    onClick={() => handleKYC(user._id, 'approve')}
                                    className="flex items-center justify-center gap-2 py-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
                                >
                                    <Check size={16} /> Approve
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default KYCReview;
