import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Lock, Mail, User, Upload, FileText } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [kycFile, setKycFile] = useState(null);

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setKycFile(e.target.files[0].name);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!kycFile) {
            setError('Please upload a KYC document (Mock)');
            return;
        }
        try {
            await register(name, email, password, role);
            if (role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[url('https://images.unsplash.com/photo-1516110833967-0b5716ca1387?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-cyber-black/80 backdrop-blur-sm"></div>

            <div className="relative z-10 w-full max-w-md p-8 glass-panel">
                <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-cyber-purple to-cyber-pink bg-clip-text text-transparent">
                    JOIN SMART BANK
                </h2>

                {error && (
                    <div className="bg-red-500/20 border border-red-500 text-red-100 p-3 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-cyber-purple w-5 h-5" />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-cyber-gray border border-white/10 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all"
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-cyber-purple w-5 h-5" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-cyber-gray border border-white/10 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-cyber-purple w-5 h-5" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-cyber-gray border border-white/10 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">Account Type</label>
                        <div className="relative">
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-cyber-gray border border-white/10 rounded-lg py-2.5 px-4 focus:outline-none focus:border-cyber-purple focus:ring-1 focus:ring-cyber-purple transition-all appearance-none text-white"
                            >
                                <option value="user">Customer</option>
                                <option value="admin">Bank Admin</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm text-gray-400">KYC Verification</label>
                        <div className="relative border-2 border-dashed border-white/20 rounded-lg p-4 text-center hover:border-cyber-purple transition-colors cursor-pointer">
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileChange}
                            />
                            <div className="flex flex-col items-center justify-center space-y-2">
                                {kycFile ? (
                                    <>
                                        <FileText className="text-cyber-green w-8 h-8" />
                                        <span className="text-sm text-cyber-green truncate max-w-full px-2">{kycFile}</span>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="text-gray-400 w-8 h-8" />
                                        <span className="text-sm text-gray-400">Upload ID Proof</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-secondary mt-2">
                        CREATE ACCOUNT
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-cyber-green hover:text-cyber-blue transition-colors">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
