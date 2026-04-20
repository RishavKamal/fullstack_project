import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Register = () => {
 const [username, setUsername] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [error, setError] = useState('');
 const { login } = useContext(AuthContext);
 const navigate = useNavigate();

 const handleSubmit = async (e) => {
 e.preventDefault();
 try {
 const { data } = await axios.post('http://localhost:5000/api/auth/register', {
 username,
 email,
 password,
 });
 login(data);
 navigate('/');
 } catch (err) {
 setError(err.response?.data?.message || 'Error creating account');
 }
 };

 return (
 <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
 <div className="card w-full max-w-md">
 <div className="text-center mb-8">
 <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
 <UserPlus className="w-6 h-6" />
 </div>
 <h2 className="text-2xl font-bold text-gray-900 ">Create an account</h2>
 <p className="text-gray-500 mt-2">Start managing your WFH sessions</p>
 </div>

 {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>}

 <form onSubmit={handleSubmit} className="space-y-4">
 <div>
 <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
 <input
 type="text"
 required
 className="input-field"
 value={username}
 onChange={(e) => setUsername(e.target.value)}
 placeholder="JohnDoe"
 />
 </div>
 <div>
 <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
 <input
 type="email"
 required
 className="input-field"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 placeholder="you@example.com"
 />
 </div>
 <div>
 <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
 <input
 type="password"
 required
 className="input-field"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 placeholder="••••••••"
 minLength={6}
 />
 </div>
 <button type="submit" className="btn-primary w-full py-2.5">
 Create Account
 </button>
 </form>

 <p className="mt-6 text-center text-sm text-gray-600 ">
 Already have an account?{' '}
 <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium active:scale-95">
 Sign in
 </Link>
 </p>
 </div>
 </div>
 );
};

export default Register;
