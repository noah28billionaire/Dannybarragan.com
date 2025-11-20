import { Users, Target, TrendingUp, Award } from 'lucide-react';
import CTASection from '../components/CTASection';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const timeline = [
    { year: '2015', event: 'Joined Primerica', description: 'Started helping families secure their financial future' },
    { year: '2017', event: 'Partnered with Alba', description: 'Formed team to expand reach across Southern California' },
    { year: '2019', event: 'Simi Valley Office', description: 'Opened dedicated office to serve local community' },
    { year: '2023', event: '1,000+ Families Served', description: 'Reached milestone of protecting over 1,000 families' },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Me</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Your trusted partner for affordable life insurance in Simi Valley
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://i0ormj1chw.ufs.sh/f/jSQgePPnosp3YdgOSuaEhJwfiZkWUvItqQoAO8LV90BdP4l2"
                alt="Danny Barragan"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">About Me</h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Danny Barragan is a Primerica representative based in Simi Valley, California. Since 2015, he has helped middle-income families protect what matters most through affordable term life insurance.
                </p>
                <p>
                  Danny's approach is straightforward: provide families with the protection they need without complicated products or high-pressure tactics. He takes time to understand each family's unique situation and creates solutions that fit both needs and budgets.
                </p>
                <p>
                  Based in Simi Valley, Danny serves families throughout Southern California with reliable term life insurance backed by Primerica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Our Mission & Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Simplicity First</h3>
              <p className="text-gray-600">
                We believe life insurance should be straightforward. No confusing products, no hidden fees - just honest term life coverage.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Family Focused</h3>
              <p className="text-gray-600">
                Every recommendation we make is guided by one question: "Would this be right for my own family?"
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Integrity Always</h3>
              <p className="text-gray-600">
                We're committed to doing what's right, even when it's not the easiest or most profitable path.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Accessible Coverage</h3>
              <p className="text-gray-600">
                Quality life insurance shouldn't be a luxury. We work to find coverage that fits your budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Our Journey
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-secondary"></div>
              {timeline.map((item, index) => (
                <div key={index} className={`mb-12 flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-gray-50 rounded-lg p-6 shadow-md">
                      <div className="text-2xl font-bold text-secondary mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-primary mb-2">{item.event}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-6 h-6 bg-secondary rounded-full border-4 border-white shadow"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">
              Meet the Team
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="https://i0ormj1chw.ufs.sh/f/jSQgePPnosp3YdgOSuaEhJwfiZkWUvItqQoAO8LV90BdP4l2"
                  alt="Danny Barragan"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">Danny Barragan</h3>
                  <p className="text-secondary font-semibold mb-3">Lead Representative</p>
                  <p className="text-gray-600">
                    With nearly a decade of experience, Danny specializes in helping families find the right coverage for their unique needs and budget.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Alba Barragan"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">Alba Barragan</h3>
                  <p className="text-secondary font-semibold mb-3">Team Partner</p>
                  <p className="text-gray-600">
                    Alba brings a personal touch to every consultation, ensuring clients feel heard and understood throughout their insurance journey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Why Term Life Insurance?
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At Primerica, we focus exclusively on term life insurance because we believe it's the best solution for most families. Here's why:
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-primary mb-3">Affordable</h3>
                <p className="text-gray-600">
                  Term life offers maximum coverage at the lowest cost, making it accessible for families on any budget.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-primary mb-3">Straightforward</h3>
                <p className="text-gray-600">
                  No complex investment components or hidden fees. You know exactly what you're paying for.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-primary mb-3">Flexible</h3>
                <p className="text-gray-600">
                  Choose coverage that matches your family's needs during the years they need it most.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
