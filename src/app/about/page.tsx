import Link from 'next/link';

export default function AboutPage() {
  const team = [
    {
      name: 'James Anderson',
      role: 'Founder & CEO',
      bio: 'With over 25 years in the automotive industry, James founded LuxRide with a vision to revolutionize the car buying experience.',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Sales Director',
      bio: 'Sarah brings 15 years of luxury automotive sales experience, ensuring every customer finds their perfect vehicle.',
    },
    {
      name: 'Michael Chen',
      role: 'Service Manager',
      bio: 'A certified master technician, Michael leads our service team with an unwavering commitment to quality.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Finance Manager',
      bio: 'Emily specializes in crafting personalized financing solutions that work for every budget.',
    },
  ];

  const milestones = [
    { year: '2009', title: 'Founded', description: 'LuxRide opened its doors in Beverly Hills with a vision for premium service.' },
    { year: '2012', title: 'Expansion', description: 'Expanded our showroom to accommodate over 50 vehicles.' },
    { year: '2016', title: 'Digital Innovation', description: 'Launched our online platform and virtual showroom experience.' },
    { year: '2020', title: 'Award Winning', description: 'Recognized as Top Luxury Dealer in Southern California.' },
    { year: '2024', title: 'EV Leadership', description: 'Became the region\'s leading electric vehicle specialist.' },
  ];

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">About LuxRide</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Redefining the Car Buying Experience
            </h1>
            <p className="text-xl text-gray-300">
              Since 2009, we&apos;ve been committed to providing an exceptional automotive experience. From our carefully curated inventory to our white-glove customer service, everything we do is designed with you in mind.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-600">15+</p>
              <p className="text-slate-600 mt-2">Years in Business</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-600">5,000+</p>
              <p className="text-slate-600 mt-2">Cars Sold</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-600">98%</p>
              <p className="text-slate-600 mt-2">Customer Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-amber-600">50+</p>
              <p className="text-slate-600 mt-2">Team Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-4xl font-bold text-slate-900 mt-2 mb-6">Built on Trust, Driven by Passion</h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  LuxRide was founded with a simple belief: buying a car should be an exciting, transparent, and enjoyable experience. Too often, customers feel overwhelmed or pressured when shopping for a vehicle. We set out to change that.
                </p>
                <p>
                  Our team consists of passionate automotive enthusiasts who genuinely love cars and care about matching each customer with their perfect vehicle. We don&apos;t just sell cars – we build relationships.
                </p>
                <p>
                  Every vehicle in our inventory is hand-selected and undergoes a comprehensive 150-point inspection. We believe in quality over quantity, which is why you&apos;ll only find the finest vehicles on our lot.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-3xl p-8 lg:p-12">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600 mb-6">
                  To provide an unmatched automotive buying experience through exceptional service, curated selection, and genuine care for every customer who walks through our doors.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700">Transparency in every transaction</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700">Quality vehicles, thoroughly inspected</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700">Customer satisfaction guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-2">Milestones</h2>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-amber-200 hidden md:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className={`bg-slate-50 rounded-2xl p-6 ${index % 2 === 0 ? 'md:ml-auto' : ''} max-w-md`}>
                      <span className="text-amber-600 font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-slate-900 mt-1">{milestone.title}</h3>
                      <p className="text-slate-600 mt-2">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-12 h-12 bg-amber-500 rounded-full items-center justify-center text-white font-bold flex-shrink-0 z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-2 mb-4">Meet the Experts</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our team of automotive professionals is here to guide you through every step of your car buying journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-amber-600 font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Find Your Dream Car?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Visit our showroom or browse our inventory online. Our team is ready to help you find the perfect vehicle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/inventory"
              className="inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl transition-all duration-200"
            >
              Browse Inventory
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 hover:border-amber-500 text-white hover:text-amber-400 font-semibold rounded-xl transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
