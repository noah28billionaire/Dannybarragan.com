import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  onNavigate: (page: string) => void;
}

export default function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="bg-gradient-to-b from-black to-gray-950 relative py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-secondary">
          Ready to Protect Your Family's Future?
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Get a free, no-obligation quote today and discover how affordable life insurance can be.
        </p>
        <button
          onClick={() => onNavigate('booking')}
          className="inline-flex items-center space-x-3 bg-secondary text-black px-10 py-5 rounded-md font-bold text-xl shadow-xl hover:bg-secondary-light transition-all duration-200"
        >
          <span>Schedule Your Free Consultation</span>
          <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </section>
  );
}
