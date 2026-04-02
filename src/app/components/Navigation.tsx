
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const location = useLocation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 bg-[#f2f9f5]/95 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-7 py-6 flex items-center justify-between">

          {/* MENU BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="hover:text-primary transition"
          >
            <Menu size={22} />
          </button>

          {/* LOGO */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 heading-font text-2xl text-primary"
          >
            بن الحسيني 
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="relative hover:text-primary transition"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* FULL SCREEN MENU */}
      <div
        className={`fixed inset-0 z-50 bg-white flex flex-col transition-all duration-500 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* TOP */}
        <div className="flex justify-between items-center p-6">
          <span className="heading-font text-xl">بن الحسيني</span>

          <button onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* CENTER */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-3xl md:text-4xl font-medium transition-all duration-300 ${
                isActive(link.path)
                  ? 'text-black'
                  : 'text-gray-400 hover:text-black'
              } hover:scale-105 hover:tracking-wide`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* BOTTOM SOCIAL */}
        <div className="pb-8 flex justify-center gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-black transition">Instagram</a>
          <a href="#" className="hover:text-black transition">Facebook</a>
          <a href="#" className="hover:text-black transition">Twitter</a>
        </div>
      </div>
    </>
  );
}