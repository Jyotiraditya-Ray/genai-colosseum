import './App.css';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Docs from './pages/Docs';
import Authentication from './pages/authentication';
import UserDashboard from './pages/user_dashboard';
import ContributionPage from './pages/contribution';
import Upgrade from './pages/upgrade';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';

// Layout for pages that include the Navbar
const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <div className="pt-12 bg-black">
      <Footer/>
      </div>
    </>
  );
};

// Component to protect routes that require a logged-in user
const ProtectedRoute = () => {
    const profile = JSON.parse(localStorage.getItem('profile'));
    return profile ? <Layout /> : <Navigate to="/authentication" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Public Routes (with Navbar) --- */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="docs" element={<Docs />} />
          <Route path="contribute" element={<ContributionPage />} />
          <Route path="upgrade" element={<Upgrade />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>

        {/* --- Authentication Route (NO Navbar) --- */}
        <Route path="/authentication" element={<Authentication />} />

        {/* --- Protected Routes (with Navbar) --- */}
        <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<UserDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;