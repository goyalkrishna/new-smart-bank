import { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Clock, User, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/admin/logs');
                setLogs(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                <Shield className="text-cyber-purple" /> System Audit Logs
            </h1>

            <div className="space-y-4">
                {logs.map((log, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        key={log._id}
                        className="glass-panel p-4 flex items-center justify-between border-l-4 border-cyber-purple"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-cyber-purple/10 rounded-full text-cyber-purple">
                                <FileText size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-white">{log.action}</h4>
                                <p className="text-sm text-gray-400">{log.details}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                                <User size={14} />
                                <span>{log.adminId?.name || 'Unknown Admin'}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock size={14} />
                                <span>{new Date(log.timestamp).toLocaleString()}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {logs.length === 0 && !loading && (
                    <div className="text-center py-10 text-gray-500">No logs recorded yet.</div>
                )}
            </div>
        </div>
    );
};

export default AuditLogs;
