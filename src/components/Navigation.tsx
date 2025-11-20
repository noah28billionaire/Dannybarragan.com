import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About Me', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Blog', page: 'blog' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-xl border-b border-secondary/10' : 'bg-black/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center space-x-3 group"
          >
            <div className="w-11 h-11 bg-gradient-to-br from-secondary to-secondary-dark rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="https://i0ormj1chw.ufs.sh/f/jSQgePPnosp3zOINSeXph1xNnXZUEuPvz6Qi78Kjdwr4mHVJ"
                alt="Primerica Logo"
                className="w-7 h-7 object-contain"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-secondary font-semibold text-lg leading-tight">
                Danny Barragan
              </div>
              <div className="text-gray-500 text-sm">Primerica Representative</div>
            </div>
          </button>

          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigate(item.page)}
                className={`font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-secondary'
                    : 'text-gray-400 hover:text-secondary'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('booking')}
              className="flex items-center space-x-2 bg-secondary text-black px-6 py-2.5 rounded-md hover:bg-secondary-light transition-all font-semibold shadow-lg"
            >
              <Calendar size={18} />
              <span>Book a Call</span>
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-secondary p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-secondary/10 mt-2">
            <div className="flex flex-col space-y-3 pt-4">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavigate(item.page)}
                  className={`text-left px-4 py-2 rounded-md transition-colors ${
                    currentPage === item.page
                      ? 'bg-secondary/10 text-secondary border border-secondary/20'
                      : 'text-gray-400 hover:bg-secondary/5 hover:text-secondary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavigate('booking')}
                className="flex items-center justify-center space-x-2 bg-secondary text-black px-6 py-3 rounded-md hover:bg-secondary-light transition-all font-semibold mx-4 shadow-lg"
              >
                <Calendar size={18} />
                <span>Book a Call</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
