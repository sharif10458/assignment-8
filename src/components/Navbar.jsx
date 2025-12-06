import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {}
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">+</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Phudu</span>
          </Link>

          {}
          <div className="flex space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Home
            </Link>
            <Link 
              to="/my-bookings" 
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              My-Bookings
            </Link>
            <Link 
              to="/blogs" 
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Blogs
            </Link>
            <button 
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Contact Us
            </button>
          </div>

          {}
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
            Emergency
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;