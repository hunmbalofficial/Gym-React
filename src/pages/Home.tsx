import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-black min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10 md:from-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 md:scale-100"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80)' }}
        />
        
        {/* Animated particles effect - hidden on small mobile */}
        <div className="absolute inset-0 z-10 overflow-hidden hidden sm:block">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-600/30 rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-red-500/50 rounded-full animate-ping" />
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-red-600/20 rounded-full animate-pulse" />
          <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-red-500/40 rounded-full animate-ping" />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <div className="mb-4 sm:mb-6 inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600/20 border border-red-600/30 rounded-full">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
            <span className="text-red-400 text-xs sm:text-sm font-medium uppercase tracking-widest">Transform Your Life</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-black text-white mb-4 sm:mb-6 tracking-tight leading-tight px-2">
            UNLEASH YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-red-700">INNER BEAST</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl md:max-w-3xl mx-auto font-light leading-relaxed px-4">
            Transform your body, mind, and spirit with world-class training and premium facilities designed for champions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center px-4">
            <Link
              to="/pricing"
              className="w-full sm:w-auto group relative px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-base sm:text-lg rounded-sm overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/40 hover:scale-105"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-red-700 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center justify-center">
                Join Now
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/programs"
              className="w-full sm:w-auto group px-8 sm:px-10 py-3 sm:py-4 border-2 border-white/30 text-white font-bold text-base sm:text-lg rounded-sm hover:border-red-500 hover:text-red-500 transition-all duration-300 backdrop-blur-sm text-center"
            >
              <span className="flex items-center justify-center">
                View Programs
                <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 max-w-3xl sm:max-w-4xl mx-auto">
            {[
              { number: '10K+', label: 'Members' },
              { number: '50+', label: 'Trainers' },
              { number: '100+', label: 'Equipment' },
              { number: '24/7', label: 'Access' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1">{stat.number}</div>
                <div className="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce hidden sm:block">
          <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-red-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block px-3 sm:px-4 py-1 bg-red-600/20 text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6 px-2">
              EXCEL WITH THE <span className="text-red-600">BEST</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg px-4">
              Experience fitness like never before with premium facilities and unmatched expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 md:px-0">
            {[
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
                title: 'Diet & Nutrition',
                description: 'Personalized meal plans to fuel your transformation journey.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 p-6 sm:p-8 rounded-2xl border border-zinc-700/50 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <div className="relative">
                  <div className="text-3xl sm:text-4xl mb-4 sm:mb-6">{feature.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/about"
              className="inline-flex items-center text-red-500 font-semibold hover:text-red-400 transition-colors"
            >
              Learn More About Us
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-16 sm:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-4">
            <div>
              <span className="inline-block px-3 sm:px-4 py-1 bg-red-600/20 text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-4">
                Our Programs
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
                FIND YOUR <span className="text-red-600">STRENGTH</span>
              </h2>
            </div>
            <Link
              to="/programs"
              className="mt-4 md:mt-0 inline-flex items-center text-gray-300 hover:text-red-500 font-medium transition-colors text-sm sm:text-base"
            >
              View All Programs
              <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { name: 'Strength Training', level: 'All Levels', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80' },
              { name: 'HIIT Cardio', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80' },
              { name: 'Bodybuilding', level: 'Advanced', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&q=80' },
              { name: 'CrossFit', level: 'All Levels', image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=600&q=80' },
            ].map((program, index) => (
              <Link
                key={index}
                to="/programs"
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer"
              >
                <div className="aspect-[3/4] sm:aspect-[3/4] overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6">
                  <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider mb-2 sm:mb-3">
                    {program.level}
                  </span>
                  <h3 className="text-sm sm:text-xl font-bold text-white group-hover:text-red-500 transition-colors duration-300">
                    {program.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-zinc-900" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80)' }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6">
            READY TO <span className="text-red-600">TRANSFORM?</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Join Iron Beast Gym today and start your journey to a stronger, fitter, and more confident version of yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center px-4">
            <Link
              to="/pricing"
              className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-base sm:text-lg rounded-sm hover:shadow-2xl hover:shadow-red-600/40 transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 border-2 border-white/30 text-white font-bold text-base sm:text-lg rounded-sm hover:border-red-500 hover:text-red-500 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
