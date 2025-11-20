import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { useState } from 'react';

interface BlogProps {
  onNavigate: (page: string) => void;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export default function Blog({ onNavigate }: BlogProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Why Term Life Insurance Beats Whole Life Insurance for Most Families",
      excerpt: "Discover why term life insurance offers better value and flexibility for middle-income families compared to expensive whole life policies.",
      content: [
        "When it comes to life insurance, families often face a critical decision: term life or whole life insurance? While whole life insurance agents tout 'cash value' and 'lifetime coverage,' the reality is that term life insurance is almost always the better choice for middle-income families.",
        "Term life insurance is pure protection. You pay a premium, and if something happens to you during the term, your family receives the death benefit. It's that simple. Whole life insurance, on the other hand, combines insurance with a savings component - and that combination rarely works in your favor.",
        "Consider this: A 35-year-old non-smoking male might pay $50-70 per month for $500,000 in term life coverage for 20 years. That same person could pay $400-500 per month for a $500,000 whole life policy. That's a difference of $350-450 per month that could be invested in retirement accounts, used to pay down debt, or saved for emergencies.",
        "The 'cash value' component of whole life insurance sounds appealing, but the returns are typically poor - often 2-3% annually after fees. Meanwhile, that extra $400 per month invested in a diversified portfolio could grow significantly more over 20-30 years.",
        "Most families need the highest amount of coverage during their working years when they have mortgages, children to support, and income to replace. Term life insurance allows you to get maximum protection during these critical years at an affordable price.",
        "At Primerica, we focus exclusively on term life insurance because we believe in giving families the best protection value. We'd rather see you adequately insured with $500,000 in term coverage than under-insured with a $100,000 whole life policy you can barely afford."
      ],
      author: "Danny Barragan",
      date: "January 15, 2025",
      readTime: "5 min read",
      image: "https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 2,
      title: "Understanding Primerica's 2025 Life Insurance Rates: What You Need to Know",
      excerpt: "A transparent look at how life insurance rates are determined and what factors affect your premium in 2025.",
      content: [
        "Life insurance rates can seem mysterious, but understanding how they're calculated can help you make informed decisions and potentially save money. Let's break down the factors that determine your Primerica term life insurance premium in 2025.",
        "Age is the primary factor affecting your rate. The younger you are when you purchase coverage, the lower your premium will be - and that rate is locked in for the entire term. A 30-year-old will pay significantly less than a 45-year-old for the same coverage, which is why we always encourage families not to wait.",
        "Your health status plays a crucial role. Non-smokers receive substantially better rates than smokers - sometimes 50% or more in savings. If you've quit smoking for at least 12 months, you may qualify for non-smoker rates. Other health factors like blood pressure, cholesterol, weight, and family medical history also impact your premium.",
        "The coverage amount and term length you choose directly affect your rate. Generally, longer terms (like 30 years versus 10 years) cost more per month, but they provide protection for more years at a locked-in rate. Similarly, higher coverage amounts result in higher premiums, but the cost per $1,000 of coverage often decreases as the total coverage increases.",
        "Your occupation and hobbies can also influence rates. High-risk occupations or activities like skydiving or scuba diving may result in higher premiums or require special underwriting. However, most standard occupations don't significantly impact your rates.",
        "Gender matters too. Statistically, women live longer than men, so female applicants typically receive lower rates than male applicants of the same age and health status.",
        "The good news? Term life insurance rates have remained competitive in 2025, and with Primerica's simplified underwriting and TermNow Express options, getting approved and covered has never been easier. Don't let rate concerns prevent you from protecting your family - you might be surprised at how affordable coverage can be."
      ],
      author: "Danny Barragan",
      date: "February 2, 2025",
      readTime: "6 min read",
      image: "https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      title: "5 Common Life Insurance Myths Debunked",
      excerpt: "Separating fact from fiction when it comes to life insurance. Don't let these misconceptions prevent you from protecting your family.",
      content: [
        "Life insurance is one of the most misunderstood financial products. Over my years helping families in Simi Valley and beyond, I've encountered the same myths repeatedly. Let's debunk the five most common misconceptions.",
        "Myth #1: 'Life insurance is too expensive.' This is the most persistent myth, and it's simply not true for term life insurance. Many people are shocked to learn they can get $500,000 in coverage for less than the cost of a daily coffee. A healthy 30-year-old might pay just $25-35 per month for substantial coverage. The 'expensive' reputation comes from whole life insurance, which can cost 10 times more for the same death benefit.",
        "Myth #2: 'I'm young and healthy, so I don't need life insurance.' Actually, being young and healthy is the BEST time to get life insurance. Your rates will be at their lowest, and you'll lock in that rate for the entire term. Plus, if you wait until you have health issues, you might face higher rates or even be declined for coverage. And if you have anyone who depends on your income - a spouse, children, or even aging parents - you need coverage now.",
        "Myth #3: 'My employer's life insurance is enough.' Most employer-provided life insurance offers 1-2 times your annual salary, which sounds substantial until you realize it won't come close to replacing your lifetime income. If you earn $60,000 per year and your employer provides 2x coverage, that's $120,000 - barely enough to cover 2 years of income, let alone a mortgage, children's education, and other long-term expenses. Plus, employer coverage typically disappears if you change jobs.",
        "Myth #4: 'Stay-at-home parents don't need life insurance.' This couldn't be more wrong. Consider the economic value of childcare, housekeeping, meal preparation, tutoring, and other services a stay-at-home parent provides. Replacing these services could cost $50,000-70,000 per year or more. Life insurance on a stay-at-home parent ensures the surviving spouse can afford help while maintaining their career.",
        "Myth #5: 'The medical exam is invasive and time-consuming.' While some policies do require medical exams, Primerica's TermNow Express option requires no medical exam at all - just answer health questions. Even policies that do require exams are simple: a paramedical professional comes to your home or office at your convenience for a quick blood draw and basic measurements. The whole process takes about 30 minutes.",
        "Don't let these myths prevent you from protecting your family. The truth is that term life insurance is affordable, accessible, and essential for most families. Schedule a free consultation to learn what coverage would actually cost for your specific situation - you might be pleasantly surprised."
      ],
      author: "Danny Barragan",
      date: "February 18, 2025",
      readTime: "7 min read",
      image: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  if (selectedPost) {
    return (
      <div className="min-h-screen pt-20 bg-white">
        <article className="container mx-auto px-4 py-16 max-w-4xl">
          <button
            onClick={() => setSelectedPost(null)}
            className="text-secondary hover:text-secondary-dark font-semibold mb-8 flex items-center space-x-2"
          >
            <ArrowRight size={20} className="rotate-180" />
            <span>Back to All Articles</span>
          </button>

          <img
            src={selectedPost.image}
            alt={selectedPost.title}
            className="w-full h-[400px] object-cover rounded-lg shadow-lg mb-8"
          />

          <div className="flex items-center space-x-6 text-gray-600 mb-6">
            <div className="flex items-center space-x-2">
              <User size={18} />
              <span>{selectedPost.author}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span>{selectedPost.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={18} />
              <span>{selectedPost.readTime}</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
            {selectedPost.title}
          </h1>

          <div className="prose prose-lg max-w-none">
            {selectedPost.content.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-600 mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Have Questions About Life Insurance?
              </h3>
              <p className="text-gray-600 mb-6">
                Schedule a free consultation to discuss your family's specific needs and get personalized recommendations.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-secondary text-white px-6 py-3 rounded-lg hover:bg-secondary-dark transition-colors font-semibold inline-flex items-center space-x-2"
              >
                <span>Contact Us Today</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Insurance Insights & Tips</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Expert advice on life insurance, family protection, and financial security
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-primary mb-3 leading-tight hover:text-secondary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <span className="text-secondary font-semibold hover:text-secondary-dark transition-colors flex items-center space-x-1">
                      <span>Read More</span>
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Get the latest life insurance tips, industry updates, and family protection strategies delivered to your inbox monthly.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A651] focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="bg-secondary text-white px-8 py-4 rounded-lg hover:bg-secondary-dark transition-colors font-semibold whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Protect Your Family?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Don't wait to secure your family's future. Get a free quote today.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-secondary text-white px-8 py-4 rounded-lg hover:bg-secondary-dark transition-colors text-lg font-semibold shadow-lg inline-flex items-center space-x-2"
          >
            <span>Schedule Free Consultation</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
