import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import SEO from './components/SEO';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Privacy from './pages/Privacy';
import Booking from './pages/Booking';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Danny Barragan - Primerica Life Insurance",
      "image": "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800",
      "@id": "",
      "url": window.location.origin,
      "telephone": "+1-805-555-1234",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "2259 Ward Ave",
        "addressLocality": "Simi Valley",
        "addressRegion": "CA",
        "postalCode": "93065",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.269,
        "longitude": -118.781
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "10:00",
          "closes": "15:00"
        }
      ],
      "sameAs": [
        "https://www.facebook.com/dannybarragan",
        "https://www.linkedin.com/in/dannybarragan"
      ],
      "description": "Danny Barragan is a Primerica life insurance representative serving Simi Valley and surrounding communities with affordable term life insurance solutions for families.",
      "areaServed": {
        "@type": "City",
        "name": "Simi Valley"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Life Insurance Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Advantage Term Life Insurance",
              "description": "Flexible 10-35 year term life insurance with coverage up to $10M+"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "TermNow Express Life Insurance",
              "description": "No exam life insurance with fast approval up to age 95"
            }
          }
        ]
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const getSEOData = () => {
    switch (currentPage) {
      case 'home':
        return {
          title: 'Danny Barragan - Primerica Life Insurance Agent in Simi Valley, CA',
          description: 'Danny Barragan offers affordable Primerica term life insurance in Simi Valley, CA. Get a free quote on custom term life policies that protect your family. Serving 2259 Ward Ave, Simi Valley, CA 93065.',
          keywords: 'Danny Barragan life insurance Simi Valley, Primerica term life insurance, affordable family protection California, life insurance agent Simi Valley, term life insurance quotes'
        };
      case 'about':
        return {
          title: 'About Me - Your Trusted Primerica Representative',
          description: 'Meet Danny Barragan, an experienced Primerica life insurance representative serving Simi Valley since 2015. Learn about our commitment to helping families with affordable term life insurance.',
          keywords: 'Danny Barragan Primerica, life insurance representative Simi Valley, Alba Barragan, Primerica agent California'
        };
      case 'services':
        return {
          title: 'Life Insurance Services - Custom Advantage & TermNow Express',
          description: 'Explore Primerica term life insurance products: Custom Advantage Term with simplified underwriting and TermNow Express with no medical exam. Compare coverage options and find the right protection for your family.',
          keywords: 'Primerica Custom Advantage, TermNow Express, term life insurance, no exam life insurance, affordable life insurance California'
        };
      case 'contact':
        return {
          title: 'Contact Danny Barragan - Free Life Insurance Quote',
          description: 'Schedule a free consultation with Danny Barragan in Simi Valley. Call (805) 555-1234 or visit our office at 2259 Ward Ave, Simi Valley, CA 93065 for a no-obligation life insurance quote.',
          keywords: 'life insurance quote Simi Valley, free consultation, Primerica office Simi Valley, contact Danny Barragan'
        };
      case 'blog':
        return {
          title: 'Life Insurance Blog - Expert Tips & Advice',
          description: 'Read expert life insurance advice from Danny Barragan. Learn about term vs whole life insurance, coverage calculations, insurance myths, and 2025 rates.',
          keywords: 'life insurance blog, term life insurance tips, insurance advice, Primerica 2025 rates'
        };
      case 'privacy':
        return {
          title: 'Privacy Policy - Danny Barragan Primerica',
          description: 'Read our privacy policy to understand how we protect and handle your personal information when you inquire about life insurance services.',
          keywords: 'privacy policy, data protection, Primerica privacy'
        };
      case 'booking':
        return {
          title: 'Book a Call - Schedule Your Free Consultation',
          description: 'Book a free consultation with Danny Barragan. Choose your preferred date and time to discuss your life insurance needs.',
          keywords: 'book appointment, schedule consultation, free quote, life insurance consultation'
        };
      default:
        return {
          title: 'Danny Barragan - Primerica Life Insurance Agent in Simi Valley, CA',
          description: 'Danny Barragan offers affordable Primerica term life insurance in Simi Valley, CA. Get a free quote on custom term life policies that protect your family.',
          keywords: 'Danny Barragan, Primerica, life insurance, Simi Valley'
        };
    }
  };

  const renderPage = () => {
    const pageProps = { onNavigate: setCurrentPage };

    switch (currentPage) {
      case 'home':
        return <Home {...pageProps} />;
      case 'about':
        return <About {...pageProps} />;
      case 'services':
        return <Services {...pageProps} />;
      case 'contact':
        return <Contact {...pageProps} />;
      case 'blog':
        return <Blog {...pageProps} />;
      case 'privacy':
        return <Privacy />;
      case 'booking':
        return <Booking {...pageProps} />;
      default:
        return <Home {...pageProps} />;
    }
  };

  const seoData = getSEOData();

  return (
    <>
      <SEO {...seoData} />
      <div className="min-h-screen bg-black">
        <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
        <main>{renderPage()}</main>
        <Footer onNavigate={setCurrentPage} />
      </div>
    </>
  );
}

export default App;
