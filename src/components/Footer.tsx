import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-black border-t border-secondary/10 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary-dark rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
                <img
                  src="https://i0ormj1chw.ufs.sh/f/jSQgePPnosp3zOINSeXph1xNnXZUEuPvz6Qi78Kjdwr4mHVJ"
                  alt="Primerica Logo"
                  className="w-7 h-7 object-contain"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </div>
              <div>
                <div className="font-bold text-lg text-secondary">Danny Barragan</div>
                <div className="text-sm text-gray-500">Primerica Representative</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Helping families in Simi Valley and beyond secure their financial future with affordable term life insurance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-secondary">Quick Links</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-secondary transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-secondary transition-colors">
                  About Me
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-secondary transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-secondary transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-secondary transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-secondary">Contact Info</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-secondary" />
                <span>2259 Ward Ave<br />Simi Valley, CA 93065</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="flex-shrink-0 text-secondary" />
                <a href="tel:+18055551234" className="hover:text-secondary transition-colors">
                  (805) 555-1234
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="flex-shrink-0 text-secondary" />
                <a href="mailto:danny@example.com" className="hover:text-secondary transition-colors">
                  danny@example.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-6 text-secondary">Follow Us</h3>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 border border-secondary/20 rounded-lg flex items-center justify-center hover:border-secondary/40 hover:bg-secondary/5 transition-all">
                <Facebook className="text-secondary" size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-secondary/20 rounded-lg flex items-center justify-center hover:border-secondary/40 hover:bg-secondary/5 transition-all">
                <Linkedin className="text-secondary" size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-secondary/20 rounded-lg flex items-center justify-center hover:border-secondary/40 hover:bg-secondary/5 transition-all">
                <Twitter className="text-secondary" size={18} />
              </a>
            </div>
            <button
              onClick={() => onNavigate('privacy')}
              className="text-sm text-gray-400 hover:text-secondary transition-colors"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        <div className="border-t border-secondary/10 pt-10 text-center text-sm text-gray-500">
          <p className="mb-6 max-w-4xl mx-auto leading-relaxed">
            Danny Barragan is an independent representative affiliated with Primerica. Life insurance products are issued by Primerica Life Insurance Company and National Benefit Life Insurance Company.
          </p>
          <p className="mb-3 text-gray-400">
            &copy; {new Date().getFullYear()} Danny Barragan. All rights reserved.
          </p>
          <p className="text-xs">
            Securities offered through PFS Investments Inc. Member FINRA/SIPC. Primerica is a member of the Insurance Marketplace Standards Association.
          </p>
        </div>
      </div>
    </footer>
  );
}
