import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { Plus, ArrowUpRight, ArrowDownLeft, LogOut, Wallet, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user, logout, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const [accounts, setAccounts] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [transferData, setTransferData] = useState({ receiver: '', amount: '' });
    const [msg, setMsg] = useState('');
    const [isLoadingData, setIsLoadingData] = useState(true);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    const fetchData = async () => {
        try {
            setIsLoadingData(true);
            const res = await axios.get('http://localhost:5000/api/auth/me');
            setAccounts(res.data.accounts);

            const txRes = await axios.get('http://localhost:5000/api/transactions');
            setTransactions(txRes.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoadingData(false);
        }
    };

    useEffect(() => {
        if (user) fetchData();
    }, [user]);

    const handleTransfer = async (e) => {
        e.preventDefault();
        if (!accounts.length) return;

        try {
            await axios.post('http://localhost:5000/api/transactions/transfer', {
                senderAccountId: accounts[0]._id, // using first account for demo
                receiverAccountNumber: transferData.receiver,
                amount: transferData.amount
            });
            setMsg('Transfer Successful!');
            fetchData();
            setTransferData({ receiver: '', amount: '' });
            setTimeout(() => setMsg(''), 3000);
        } catch (err) {
            setMsg(err.response?.data?.message || 'Transfer Failed');
            setTimeout(() => setMsg(''), 3000);
        }
    };

    if (loading || !user) return <div className="text-white flex items-center justify-center h-screen">Loading...</div>;

    return (
        <div className="min-h-screen bg-cyber-black p-4 md:p-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-cyber-green to-cyber-blue bg-clip-text text-transparent">Hello, {user.name}</h1>
                    <p className="text-gray-400 text-sm">Welcome back to SmartBank</p>
                </div>
                <button onClick={logout} className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors">
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Accounts & Transfer */}
                <div className="lg:col-span-1 space-y-8">
                    {/* Account Card */}
                    {accounts.map(acc => (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            key={acc._id}
                            className="glass-panel p-6 neon-border relative overflow-hidden"
                        >
                            <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-cyber-green/20 rounded-full blur-3xl"></div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-gray-400 text-sm uppercasetracking-wider">{acc.type} Account</p>
                                    <p className="text-2xl font-mono mt-1 tracking-widest text-white">{acc.accountNumber}</p>
                                </div>
                                <Wallet className="text-cyber-green" />
                            </div>
                            <div>
                                <span className="text-sm text-gray-400">Available Balance</span>
                                <h2 className="text-4xl font-bold text-cyber-green text-shadow-glow">${acc.balance.toLocaleString()}</h2>
                            </div>
                        </motion.div>
                    ))}

                    {/* Transfer Form */}
                    <div className="glass-panel p-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                            <Plus className="mr-2 text-cyber-pink" /> Quick Transfer
                        </h3>
                        {msg && <div className={`p-2 mb-2 text-center rounded text-sm ${msg.includes('Failed') ? 'bg-red-500/20 text-red-200' : 'bg-green-500/20 text-green-200'}`}>{msg}</div>}

                        <form onSubmit={handleTransfer} className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-400 uppercase">Receiver Account</label>
                                <input
                                    type="text"
                                    value={transferData.receiver}
                                    onChange={e => setTransferData({ ...transferData, receiver: e.target.value })}
                                    className="w-full bg-cyber-slate border border-white/10 rounded p-2 text-white focus:border-cyber-pink outline-none mt-1 font-mono"
                                    placeholder="1234567890"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-400 uppercase">Amount</label>
                                <input
                                    type="number"
                                    value={transferData.amount}
                                    onChange={e => setTransferData({ ...transferData, amount: e.target.value })}
                                    className="w-full bg-cyber-slate border border-white/10 rounded p-2 text-white focus:border-cyber-pink outline-none mt-1 font-mono"
                                    placeholder="0.00"
                                />
                            </div>
                            <button className="w-full btn-secondary">SEND MONEY</button>
                        </form>
                    </div>
                </div>

                {/* Right Column: Transactions */}
                <div className="lg:col-span-2">
                    <div className="glass-panel p-6 h-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
                            <button onClick={fetchData} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                                <RefreshCw size={18} className={`text-cyber-green ${isLoadingData ? 'animate-spin' : ''}`} />
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-gray-400 text-sm border-b border-white/5">
                                        <th className="pb-3 pl-2">Type</th>
                                        <th className="pb-3">Account</th>
                                        <th className="pb-3">Date</th>
                                        <th className="pb-3 text-right pr-2">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {transactions.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="text-center py-8 text-gray-500">No transactions yet</td>
                                        </tr>
                                    ) : (
                                        transactions.map(tx => {
                                            const isSender = accounts.some(a => a._id === tx.sender._id);
                                            return (
                                                <tr key={tx._id} className="hover:bg-white/5 transition-colors">
                                                    <td className="py-4 pl-2">
                                                        <div className="flex items-center space-x-2">
                                                            {isSender ? (
                                                                <div className="p-2 rounded-full bg-red-500/10 text-red-400">
                                                                    <ArrowUpRight size={16} />
                                                                </div>
                                                            ) : (
                                                                <div className="p-2 rounded-full bg-green-500/10 text-green-400">
                                                                    <ArrowDownLeft size={16} />
                                                                </div>
                                                            )}
                                                            <span className="text-sm">{isSender ? 'Sent' : 'Received'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 font-mono text-sm text-gray-300">
                                                        {isSender ? `To: ${tx.receiver.accountNumber}` : `From: ${tx.sender.accountNumber}`}
                                                    </td>
                                                    <td className="py-4 text-sm text-gray-400">
                                                        {new Date(tx.timestamp).toLocaleDateString()}
                                                    </td>
                                                    <td className={`py-4 text-right pr-2 font-bold font-mono ${isSender ? 'text-red-400' : 'text-green-400'}`}>
                                                        {isSender ? '-' : '+'}${tx.amount.toLocaleString()}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
