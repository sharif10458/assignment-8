import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DoctorDetails from './pages/DoctorDetails';
import MyBookings from './pages/MyBookings';
import Footer from './components/Footer';


const Navbar = () => {
  return (
    <nav style={{ 
      backgroundColor: 'white', 
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      width: '100%',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '64px',
        padding: '0 20px'
      }}>
        
        {}
        <a href="/" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px',
          textDecoration: 'none'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: '#2563eb',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>+</div>
          <span style={{ 
            fontSize: '20px', 
            fontWeight: 'bold',
            color: '#111'
          }}>Phudu</span>
        </a>

        {}
        <div style={{ display: 'flex', gap: '30px' }}>
          <a href="/" style={{ 
            color: '#374151', 
            textDecoration: 'none',
            fontWeight: '500'
          
          }}>Home</a>
          <a href="/my-bookings" style={{ 
            color: '#374151', 
            textDecoration: 'none',
            fontWeight: '500'
          }}>My-Bookings</a>
          <a href="/blogs" style={{ 
            color: '#374151', 
            textDecoration: 'none',
            fontWeight: '500'
          }}>Blogs</a>
          <button style={{ 
            color: '#374151', 
            background: 'none',
            border: 'none',
            fontWeight: '500',
            cursor: 'pointer'
          }}>Contact Us</button>
        </div>

        {}
        <button style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '10px 24px',
          borderRadius: '9999px',
          fontWeight: '600',
          border: 'none',
          cursor: 'pointer'
        }}>Emergency</button>
      </div>
    </nav>
  );
};


import Blogs from './pages/Blogs';

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/blogs" element={<Blogs />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;