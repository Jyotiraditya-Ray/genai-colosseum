import { NavLink } from 'react-router-dom';
import { GithubIcon, LinkedinIcon, TwitterIcon } from 'lucide-react';

const Logo = () => (
    <svg height="32" width="32" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="5" fill="none" />
        <circle cx="50" cy="50" r="25" fill="white" />
    </svg>
);

const Footer = () => {
    return (
        <footer className="bg-black border-t border-gray-800 text-gray-400" style={{ fontFamily: '"Share Tech Mono", monospace' }}>
            <div className="max-w-7xl mx-auto py-12 px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Column 1: Logo and Tagline */}
                    <div className="md:col-span-1">
                        <NavLink to="/" className="flex items-center space-x-4 mb-4" style={{ textDecoration: 'none' }}>
                            <Logo />
                            <span className="text-xl font-bold tracking-wider text-white" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
                                GenAI Colosseum
                            </span>
                        </NavLink>
                        <p className="text-sm">
                            Simplifying Innovation, One Project at a Time.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="font-bold text-white mb-4" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>Quick Links</h3>
                        <ul className="space-y-3">
                            <li><NavLink to="/dashboard" className="hover:text-[#7DBF5F] transition-colors">Dashboard</NavLink></li>
                            <li><NavLink to="/contribute" className="hover:text-[#7DBF5F] transition-colors">Contribute</NavLink></li>
                            <li><NavLink to="/docs" className="hover:text-[#7DBF5F] transition-colors">Docs</NavLink></li>
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div>
                        <h3 className="font-bold text-white mb-4" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>Company</h3>
                        <ul className="space-y-3">
                            <li><NavLink to="/about" className="hover:text-[#7DBF5F] transition-colors">About Us</NavLink></li>
                            <li><NavLink to="/contact" className="hover:text-[#7DBF5F] transition-colors">Contact</NavLink></li>
                            <li><NavLink to="/upgrade" className="hover:text-[#7DBF5F] transition-colors">Pricing</NavLink></li>
                        </ul>
                    </div>

                    {/* Column 4: Legal */}
                    <div>
                        <h3 className="font-bold text-white mb-4" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>Legal</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-[#7DBF5F] transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[#7DBF5F] transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500 mb-4 md:mb-0">
                        © {new Date().getFullYear()} GenAI Colosseum. All Rights Reserved.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-500 hover:text-[#7DBF5F] transition-colors"><GithubIcon size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-[#7DBF5F] transition-colors"><LinkedinIcon size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-[#7DBF5F] transition-colors"><TwitterIcon size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;