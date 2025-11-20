import { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BookingProps {
  onNavigate: (page: string) => void;
}

export default function Booking({ onNavigate }: BookingProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const generateDateOptions = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 60; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dayOfWeek = date.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        const dateStr = date.toISOString().split('T')[0];
        const displayStr = date.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        });
        dates.push({ value: dateStr, label: displayStr });
      }

      if (dates.length >= 30) break;
    }

    return dates;
  };

  const dateOptions = generateDateOptions();

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: dbError } = await supabase
        .from('appointments')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            appointment_date: formData.date,
            appointment_time: formData.time,
            status: 'pending',
          },
        ]);

      if (dbError) throw dbError;

      await fetch('https://hook.us2.make.com/np45qgj1u9aiujaiec4vjit5hq8ot25x', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'booking',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          date: formData.date,
          time: formData.time,
        }),
      });

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', date: '', time: '' });
    } catch (err) {
      setError('Failed to book appointment. Please try again.');
      console.error('Booking error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-black pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-br from-gray-950 to-black border border-secondary/20 rounded-2xl p-12 shadow-2xl">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-secondary" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6 text-glow">
                Appointment Booked!
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Thank you for scheduling a call with Danny Barragan. You'll receive a confirmation email shortly with all the details.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onNavigate('home');
                }}
                className="bg-secondary text-black px-8 py-4 rounded-md font-semibold text-lg hover:bg-secondary-light transition-all duration-200 shadow-lg"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-secondary mb-6 text-glow-lg">
              Book a Call with Danny
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Schedule a free consultation to discuss your life insurance needs
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-950 to-black border border-secondary/20 rounded-2xl p-8 md:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="flex items-center text-gray-300 font-medium mb-2">
                  <User className="w-5 h-5 mr-2 text-secondary" />
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="flex items-center text-gray-300 font-medium mb-2">
                  <Mail className="w-5 h-5 mr-2 text-secondary" />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="flex items-center text-gray-300 font-medium mb-2">
                  <Phone className="w-5 h-5 mr-2 text-secondary" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors"
                  placeholder="(805) 555-1234"
                />
              </div>

              <div>
                <label htmlFor="date" className="flex items-center text-gray-300 font-medium mb-2">
                  <Calendar className="w-5 h-5 mr-2 text-secondary" />
                  Preferred Date
                </label>
                <select
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors cursor-pointer"
                >
                  <option value="" className="bg-gray-900">Select a date</option>
                  {dateOptions.map((dateOption) => (
                    <option key={dateOption.value} value={dateOption.value} className="bg-gray-900">
                      {dateOption.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="time" className="flex items-center text-gray-300 font-medium mb-2">
                  <Clock className="w-5 h-5 mr-2 text-secondary" />
                  Preferred Time
                </label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-secondary/50 transition-colors cursor-pointer"
                >
                  <option value="" className="bg-gray-900">Select a time slot</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot} className="bg-gray-900">
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-400">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-secondary text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary-light transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Booking...' : 'Book Appointment'}
              </button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-400 hover:text-secondary transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
