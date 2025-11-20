import { Check, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import CTASection from '../components/CTASection';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What's the difference between term life and whole life insurance?",
      answer: "Term life insurance provides coverage for a specific period (10-35 years) at a lower cost, while whole life insurance is permanent and includes an investment component. At Primerica, we focus exclusively on term life because it offers the best protection value for most families. Term life allows you to get significantly more coverage for your money during the years your family needs it most."
    },
    {
      question: "How much life insurance do I need?",
      answer: "A general rule of thumb is 10-12 times your annual income, but your specific needs depend on factors like outstanding debts, mortgage balance, number of dependents, education goals, and your family's lifestyle. During our free consultation, we'll help you calculate the right coverage amount for your unique situation."
    },
    {
      question: "Can I get coverage if I have health issues?",
      answer: "Yes! Our TermNow Express product offers simplified underwriting with no medical exam required. While certain conditions may affect your rates or eligibility, we work with you to find the best available coverage options. We have products designed for various health situations and age ranges."
    },
    {
      question: "How long does the application process take?",
      answer: "With our TermNow Express option, you can get approved in as little as 24-48 hours with no medical exam required. For Custom Advantage Term Life with simplified underwriting, the process typically takes 2-4 weeks. We'll guide you through every step to make it as smooth as possible."
    },
    {
      question: "What happens when my term expires?",
      answer: "You have several options: renew your policy (rates will be higher based on your current age), convert to permanent coverage if available, or let the policy expire if you no longer need coverage. Many families find they need less coverage as they age and their financial obligations decrease."
    },
    {
      question: "Why should I choose Primerica over other companies?",
      answer: "Primerica has been helping middle-income families for over 45 years, with 5 million+ policies in force and A-rated financial strength. We specialize exclusively in term life insurance, so we focus on providing affordable, straightforward coverage. You'll work with a dedicated local representative who knows your community."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Simple, affordable term life insurance solutions tailored to protect your family
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-secondary text-white rounded-lg p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Why We Only Offer Term Life Insurance</h2>
              <p className="text-lg leading-relaxed">
                At Primerica, we believe in keeping things simple. We don't sell whole life, universal life, or variable life insurance. Why? Because term life insurance provides the most coverage for the lowest cost, making it the best choice for most families. No complex investment components, no hidden fees - just straightforward protection when your family needs it most.
              </p>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Our Product Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Product</th>
                  <th className="px-6 py-4 text-left font-semibold">Term Length</th>
                  <th className="px-6 py-4 text-left font-semibold">Max Coverage</th>
                  <th className="px-6 py-4 text-left font-semibold">Key Features</th>
                  <th className="px-6 py-4 text-left font-semibold">Ideal For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">Custom Advantage Term</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">10-35 years</td>
                  <td className="px-6 py-4 text-gray-600">$10M+</td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="space-y-1">
                      <li>• Simplified underwriting</li>
                      <li>• Convertible options</li>
                      <li>• Level premiums</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">Growing families, primary earners</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">TermNow Express</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">10-35 years</td>
                  <td className="px-6 py-4 text-gray-600">$10M+</td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="space-y-1">
                      <li>• No medical exam</li>
                      <li>• Fast approval</li>
                      <li>• Up to age 95</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">Quick coverage needs, seniors</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">Optional Riders</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">Varies</td>
                  <td className="px-6 py-4 text-gray-600">Varies</td>
                  <td className="px-6 py-4 text-gray-600">
                    <ul className="space-y-1">
                      <li>• Child term rider</li>
                      <li>• Terminal illness</li>
                      <li>• Waiver of premium</li>
                    </ul>
                  </td>
                  <td className="px-6 py-4 text-gray-600">Extra family protection</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Detailed Product Information
          </h2>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Custom Advantage Term Life</h3>
              <p className="text-gray-600 mb-6">
                Our most popular product, designed for families who want comprehensive, flexible protection with simplified underwriting.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Flexible Term Lengths</p>
                    <p className="text-gray-600 text-sm">Choose from 10, 15, 20, 25, 30, or 35-year terms to match your family's needs</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">High Coverage Amounts</p>
                    <p className="text-gray-600 text-sm">Coverage available up to $10 million or more for qualifying applicants</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Convertible to Permanent</p>
                    <p className="text-gray-600 text-sm">Option to convert to permanent coverage without medical exam during conversion period</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Level Premiums</p>
                    <p className="text-gray-600 text-sm">Your rate stays the same for the entire term period</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">TermNow Express</h3>
              <p className="text-gray-600 mb-6">
                Fast, convenient coverage with no medical exam required. Perfect for those who need protection quickly or prefer a simplified application process.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">No Medical Exam</p>
                    <p className="text-gray-600 text-sm">Simplified underwriting based on health questions only</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Quick Approval</p>
                    <p className="text-gray-600 text-sm">Get approved in as little as 24-48 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Extended Age Range</p>
                    <p className="text-gray-600 text-sm">Available for applicants up to age 95</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-primary">Competitive Rates</p>
                    <p className="text-gray-600 text-sm">Affordable premiums despite no medical exam requirement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Optional Riders for Enhanced Protection
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-3">Child Term Rider</h3>
              <p className="text-gray-600 mb-4">
                Add coverage for your children at a very affordable rate. Covers all eligible children in your household with one rider.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Coverage for all children</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Low monthly cost</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Convertible at age 25</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-3">Terminal Illness Benefit</h3>
              <p className="text-gray-600 mb-4">
                Access a portion of your death benefit if diagnosed with a terminal illness with limited life expectancy.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Up to 50% advance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Financial flexibility</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Peace of mind</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-primary mb-3">Waiver of Premium</h3>
              <p className="text-gray-600 mb-4">
                If you become totally disabled, your premiums are waived while your coverage continues in full force.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Premium relief</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Coverage continues</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="text-secondary flex-shrink-0 mt-1" size={16} />
                  <span>Disability protection</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-4">
            Key Benefits of Our Coverage
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            What makes Primerica term life insurance the right choice for your family
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="text-4xl font-bold text-secondary mb-2">$0</div>
              <p className="text-gray-600">Application Fees</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="text-4xl font-bold text-secondary mb-2">24-48hr</div>
              <p className="text-gray-600">Fast Approval Available</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="text-4xl font-bold text-secondary mb-2">A-Rated</div>
              <p className="text-gray-600">Financial Strength</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <div className="text-4xl font-bold text-secondary mb-2">5M+</div>
              <p className="text-gray-600">Policies in Force</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-primary pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="text-secondary flex-shrink-0" size={24} />
                  ) : (
                    <ChevronDown className="text-secondary flex-shrink-0" size={24} />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
