import { useState } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api/auth`
});

const AuthPage = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [fields, setFields] = useState({ name: '', email: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFields({ ...fields, [e.target.name]: e.target.value });
    };

    const handleModeSwitch = () => {
        setIsSignup((prev) => !prev);
        setFields({ name: '', email: '', password: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const endpoint = isSignup ? '/signup' : '/login';
        const successMessage = isSignup ? 'Account created successfully!' : 'Logged in successfully!';

        try {
            const { data } = await API.post(endpoint, fields);
            toast.success(successMessage);
            localStorage.setItem('profile', JSON.stringify({ ...data }));
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'An unexpected error occurred.';
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
            <Toaster 
                position="top-center" 
                reverseOrder={false}
                toastOptions={{
                    duration: 5000,
                    style: { fontFamily: '"Mozilla Headline", sans-serif', background: '#000', color: '#7DBF5F', border: '1px solid #7DBF5F' },
                    success: { style: { background: '#000', color: '#7DBF5F' } },
                    error: { style: { background: '#000', color: '#FF5B5B', border: '1px solid #FF5B5B' } },
                }}
            />
            <div className="relative w-full max-w-sm">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#7DBF5F] to-green-600 rounded-xl blur-lg opacity-50"></div>
                <div className="relative bg-black backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-700">
                    <h2 className="text-3xl font-bold text-center mb-6 text-white" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {isSignup && (
                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Name</label>
                                <input type="text" name="name" value={fields.name} onChange={handleChange} required className="w-full px-4 py-2 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F] transition-all" />
                            </div>
                        )}
                        <div>
                            <label className="block text-gray-400 mb-2 text-sm">Email</label>
                            <input type="email" name="email" value={fields.email} onChange={handleChange} required className="w-full px-4 py-2 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F] transition-all" />
                        </div>
                        <div>
                            <label className="block text-gray-400 mb-2 text-sm">Password</label>
                            <input type="password" name="password" value={fields.password} onChange={handleChange} required className="w-full px-4 py-2 bg-gray-800 rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#7DBF5F] transition-all" />
                        </div>
                        <button type="submit" disabled={isLoading} className="w-full py-3 bg-[#7DBF5F] hover:bg-green-500 text-black font-bold rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
                            {isLoading ? 'Processing...' : (isSignup ? 'Sign Up' : 'Login')}
                        </button>
                    </form>
                    <div className="text-center mt-6">
                        <button onClick={handleModeSwitch} className="text-[#7DBF5F] hover:underline mt-2 text-sm" type="button">
                            {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;