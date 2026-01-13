import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Avatar, Menu, MenuItem, IconButton } from '@mui/material';

const Logo = () => (
  <svg height="32" width="32" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="5" fill="none" />
    <circle cx="50" cy="50" r="25" fill="white" />
  </svg>
);

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Community', path: '/dashboard' },
  { name: 'Docs', path: '/docs' },
  { name: 'Contact', path: '/contact' }
];

const Navbar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('profile')));
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    navigate('/upgrade');
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    handleMenuClose();
    navigate('/');
  };

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('profile')));
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-12 py-5 bg-black z-50 border-b border-gray-700">
      <NavLink to="/" className="flex items-center space-x-4" style={{ textDecoration: 'none' }}>
        <Logo />
        <span className="text-xl font-bold tracking-wider text-white" style={{ fontFamily: '"Mozilla Headline", sans-serif' }}>
          GenAI Colosseum
        </span>
      </NavLink>

      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/'}
            className="relative text-white font-medium transition-colors duration-300 group"
            style={{ fontFamily: '"Mozilla Headline", sans-serif' }}
          >
            {({ isActive }) => (
              <>
                {link.name}
                <span
                  className={`absolute -bottom-2 left-0 w-full h-0.5 transition-transform duration-300 ease-out ${
                    isActive ? 'scale-x-100 bg-[#7DBF5F]' : 'scale-x-0 group-hover:scale-x-100 bg-white/70'
                  }`}
                ></span>
              </>
            )}
          </NavLink>
        ))}
        
        {user ? (
            // If user is logged in
            <div className="flex items-center space-x-4">
                <button
                    onClick={() => navigate('/contribute')}
                    className="relative overflow-hidden px-6 py-2 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    style={{
                        backgroundColor: '#4D8334',
                        backgroundImage: 'linear-gradient(140deg, transparent 25%, rgba(255, 255, 255, 0.15) 50%, transparent 75%), linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        fontFamily: '"Mozilla Headline", sans-serif',
                    }}
                >
                    Contribute
                </button>
                <IconButton onClick={handleMenuClick}>
                    <Avatar sx={{ bgcolor: '#7DBF5F', color: 'black', fontWeight: 'bold' }}>
                        {user.result.name[0].toUpperCase()}
                    </Avatar>
                </IconButton>
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    sx={{
                        '& .MuiPaper-root': {
                            backgroundColor: 'black',
                            color: '#7DBF5F',
                            border: '1px solid #333',
                            marginTop: '8px',
                        },
                    }}
                >
                    <MenuItem onClick={handleMenuClose} sx={{ fontFamily: '"Mozilla Headline", sans-serif' }}>Upgrade</MenuItem>
                    <MenuItem onClick={handleLogout} sx={{ fontFamily: '"Mozilla Headline", sans-serif' }}>Logout</MenuItem>
                </Menu>
            </div>
        ) : (
            // If user is logged out
            <button
                onClick={() => navigate('/authentication')}
                className="relative overflow-hidden px-6 py-2 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                style={{
                    backgroundColor: '#4D8334',
                    backgroundImage: 'linear-gradient(140deg, transparent 25%, rgba(255, 255, 255, 0.15) 50%, transparent 75%), linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    fontFamily: '"Mozilla Headline", sans-serif',
                }}
            >
                Get Started
            </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;