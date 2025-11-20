import { Shield, Clock, Heart, Award, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import CTASection from '../components/CTASection';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "Danny took the time to understand our family's needs and found us coverage we could actually afford. He made the whole process simple and stress-free.",
      author: "Sarah M.",
      location: "Simi Valley, CA"
    },
    {
      text: "I had been putting off getting life insurance for years. Danny explained everything clearly and helped me get covered in less than a week. Highly recommend!",
      author: "Michael R.",
      location: "Thousand Oaks, CA"
    },
    {
      text: "Working with Danny was a game-changer. He showed us how affordable term life insurance is and helped us protect our growing family without breaking the bank.",
      author: "Jennifer & Tom L.",
      location: "Moorpark, CA"
    },
    {
      text: "Danny's expertise and genuine care for his clients shine through. He found us better coverage at a lower cost than we thought possible.",
      author: "Robert K.",
      location: "Camarillo, CA"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-black">
      <section className="relative bg-black pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-black to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-40 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h1 className="text-6xl md:text-8xl font-bold text-secondary leading-tight text-glow-lg">
              Protect Your Family's Future
            </h1>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-secondary/10 rounded-full blur-3xl"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-secondary/30 shadow-glow-subtle">
                  <img
                    src="https://i0ormj1chw.ufs.sh/f/jSQgePPnosp3YdgOSuaEhJwfiZkWUvItqQoAO8LV90BdP4l2"
                    alt="Danny Barragan, Primerica Representative"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center center' }}
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-sm border border-secondary/20 rounded-lg px-6 py-3 whitespace-nowrap">
                  <p className="text-secondary font-semibold text-base">America's Top Insurance Professional</p>
                </div>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              <span className="text-secondary font-semibold">Danny Barragan</span>, Primerica Representative serving Simi Valley with comprehensive life insurance solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => onNavigate('booking')}
                className="bg-secondary text-black px-8 py-4 rounded-md font-semibold text-lg hover:bg-secondary-light transition-all duration-200 shadow-lg"
              >
                Get Your Free Quote
              </button>

              <button
                onClick={() => onNavigate('services')}
                className="border border-secondary/30 text-secondary px-8 py-4 rounded-md font-semibold text-lg hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-200"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-black to-gray-950 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div>
              <img
                src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Danny Barragan, Primerica Representative"
                className="rounded-lg w-full h-[400px] object-cover border border-secondary/10 shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary text-glow">
                Meet Danny Barragan
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Since 2015, I've helped families in Simi Valley and across California secure their financial future with affordable term life insurance through Primerica.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My approach: honest, straightforward solutions without gimmicks. Together with my partner Alba Barragan, we focus exclusively on term life insurance because it offers the best protection for middle-income families.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center space-x-2 text-secondary font-semibold text-lg hover:text-secondary-light transition-colors group"
              >
                <span>Learn More About Me</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-950 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4 text-glow">
              Our Life Insurance Solutions
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Primerica specializes in term life insurance - the most straightforward coverage for your family
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <div className="premium-card rounded-xl p-8 hover:scale-[1.02] transition-all duration-300">
              <div className="w-14 h-14 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-secondary" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                Custom Advantage Term Life
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Flexible 10-35 year terms with coverage up to $10M+. Features simplified underwriting and convertible options - perfect for growing families who need comprehensive protection.
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="text-secondary font-semibold hover:text-secondary-light transition-colors inline-flex items-center space-x-2 group"
              >
                <span>Learn More</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            <div className="premium-card rounded-xl p-8 hover:scale-[1.02] transition-all duration-300">
              <div className="w-14 h-14 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Clock className="text-secondary" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                TermNow Express
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                No medical exam required with coverage available up to age 95. Get approved fast with our streamlined application process - ideal for quick coverage needs.
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="text-secondary font-semibold hover:text-secondary-light transition-colors inline-flex items-center space-x-2 group"
              >
                <span>Learn More</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            <div className="premium-card rounded-xl p-8 hover:scale-[1.02] transition-all duration-300">
              <div className="w-14 h-14 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Heart className="text-secondary" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-4">
                Family Protection Riders
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Add child riders and terminal illness benefits to enhance your coverage. Affordable add-ons that provide extra peace of mind for your entire family.
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="text-secondary font-semibold hover:text-secondary-light transition-colors inline-flex items-center space-x-2 group"
              >
                <span>Learn More</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-gray-950 to-black relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4 text-glow">
              Why Choose Primerica?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Trusted by millions of families across North America
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-20">
            <div className="text-center premium-card rounded-xl p-10">
              <div className="text-6xl font-bold text-secondary mb-3">5M+</div>
              <p className="text-gray-400 font-medium text-lg">Policies in Force</p>
            </div>
            <div className="text-center premium-card rounded-xl p-10">
              <div className="text-6xl font-bold text-secondary mb-3">A+</div>
              <p className="text-gray-400 font-medium text-lg">Financial Strength</p>
            </div>
            <div className="text-center premium-card rounded-xl p-10">
              <div className="text-6xl font-bold text-secondary mb-3">45+</div>
              <p className="text-gray-400 font-medium text-lg">Years in Business</p>
            </div>
            <div className="text-center premium-card rounded-xl p-10 flex flex-col items-center justify-center">
              <Award className="text-secondary mb-4" size={48} />
              <p className="text-gray-400 font-medium text-lg">IBD Award Winner</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto premium-card rounded-xl p-12">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-secondary/10 border border-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">
                  Commitment to Protection
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Primerica is a member of the Insurance Marketplace Standards Association (IMSA), demonstrating our commitment to high ethical standards and consumer protection. Our term life insurance products are issued by A-rated carriers, ensuring your family's security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4 text-glow">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-400">
              Real stories from families we've helped protect
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="premium-card rounded-2xl p-12 md:p-16">
              <div className="flex justify-center mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-secondary fill-current" size={24} />
                ))}
              </div>
              <p className="text-2xl md:text-3xl text-center mb-8 italic leading-relaxed text-gray-200">
                "{testimonials[currentTestimonial].text}"
              </p>
              <div className="text-center">
                <p className="font-bold text-xl text-secondary">{testimonials[currentTestimonial].author}</p>
                <p className="text-gray-400 text-lg">{testimonials[currentTestimonial].location}</p>
              </div>
            </div>

            <div className="flex justify-center items-center space-x-6 mt-12">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 border border-secondary/30 rounded-full flex items-center justify-center hover:border-secondary/50 hover:bg-secondary/5 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="text-secondary" size={20} />
              </button>
              <div className="flex space-x-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentTestimonial ? 'bg-secondary w-8' : 'bg-secondary/30 w-2'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 border border-secondary/30 rounded-full flex items-center justify-center hover:border-secondary/50 hover:bg-secondary/5 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="text-secondary" size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
