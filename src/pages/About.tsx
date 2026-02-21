const About = () => {
  const features = [
    {
      icon: '🏋️',
      title: 'Modern Equipment',
      description: 'State-of-the-art machines and free weights from top brands for optimal training.',
    },
    {
      icon: '👨‍🏫',
      title: 'Certified Trainers',
      description: 'Expert guidance from world-class certified fitness professionals.',
    },
    {
      icon: '🥗',
      title: 'Diet & Nutrition Plans',
      description: 'Personalized meal plans to fuel your transformation journey.',
    },
    {
      icon: '⏰',
      title: '24/7 Access',
      description: 'Train whenever you want with round-the-clock gym access.',
    },
    {
      icon: '🧘',
      title: 'Recovery Zone',
      description: 'Sauna, steam room, and stretching areas for optimal recovery.',
    },
    {
      icon: '💪',
      title: 'Personal Training',
      description: 'One-on-one sessions with elite fitness experts.',
    },
  ];

  const timeline = [
    { year: '2018', title: 'Founded', description: 'Iron Beast Gym was established with a vision to transform fitness.' },
    { year: '2019', title: 'Expansion', description: 'Expanded to include state-of-the-art equipment and facilities.' },
    { year: '2021', title: 'Growth', description: 'Reached 5,000+ members with premium training programs.' },
    { year: '2024', title: 'Excellence', description: 'Named Best Gym in the region with 10,000+ members.' },
  ];

  return (
    <div className="bg-black min-h-screen pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-1 bg-red-600/20 text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">
              About Us
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              WHO WE <span className="text-red-600">ARE</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Iron Beast Gym is more than just a fitness center – it's a community of dedicated individuals committed to pushing their limits and achieving their full potential.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-white mb-6">
                OUR <span className="text-red-600">STORY</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Founded in 2018, Iron Beast Gym began with a simple mission: to create a premium fitness experience that combines cutting-edge facilities with expert guidance. What started as a small gym has evolved into one of the most sought-after fitness destinations in the region.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Our philosophy is built on three pillars: dedication, expertise, and results. We believe that everyone has an inner beast waiting to be unleashed, and we're here to help you find yours.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: '10K+', label: 'Happy Members' },
                  { number: '50+', label: 'Expert Trainers' },
                ].map((stat, index) => (
                  <div key={index} className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-700">
                    <div className="text-3xl font-black text-red-600 mb-1">{stat.number}</div>
                    <div className="text-gray-400 text-sm uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl blur-2xl opacity-30" />
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                alt="Gym interior"
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              WHY <span className="text-red-600">IRON BEAST</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We offer everything you need to achieve your fitness goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-zinc-900 to-zinc-800/50 p-8 rounded-2xl border border-zinc-800 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="text-4xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              OUR <span className="text-red-600">JOURNEY</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-red-600 via-red-900 to-transparent hidden md:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 md:px-8">
                    <div className={`bg-zinc-800/50 p-6 rounded-xl border border-zinc-700 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="text-3xl font-black text-red-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 bg-red-600 rounded-full shadow-lg shadow-red-600/50 z-10 flex-shrink-0" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-900/20 to-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            JOIN THE <span className="text-red-600">BEAST</span> FAMILY
          </h2>
          <p className="text-gray-400 mb-8">
            Ready to start your transformation? Come visit us today!
          </p>
          <a
            href="/pricing"
            className="inline-block px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-sm hover:shadow-2xl hover:shadow-red-600/40 transition-all duration-300 hover:scale-105"
          >
            View Membership Plans
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
