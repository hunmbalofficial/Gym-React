import { Link } from 'react-router-dom';

const Programs = () => {
  const programs = [
    {
      id: 1,
      name: 'Strength Training',
      description: 'Build raw power with our comprehensive weight training programs designed for all levels.',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
      level: 'All Levels',
      duration: '60-90 min',
      features: ['Free Weights', 'Machines', 'Power Racks', 'Personalized Plans'],
    },
    {
      id: 2,
      name: 'HIIT Cardio',
      description: 'Intense fat-burning sessions to shred calories and boost cardiovascular endurance.',
      image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=800&q=80',
      level: 'Intermediate',
      duration: '45-60 min',
      features: ['Battle Ropes', 'Rowing', 'Sprint Intervals', 'Metabolic Conditioning'],
    },
    {
      id: 3,
      name: 'Bodybuilding',
      description: 'Sculpt your physique with targeted muscle building programs and competition prep.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=800&q=80',
      level: 'Advanced',
      duration: '90-120 min',
      features: ['Hypertrophy Training', 'Contest Prep', 'Supplement Guidance', 'Posing Classes'],
    },
    {
      id: 4,
      name: 'CrossFit',
      description: 'Functional fitness challenges that test your entire capabilities and build real-world strength.',
      image: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=800&q=80',
      level: 'All Levels',
      duration: '60 min',
      features: ['Olympic Lifts', 'Gymnastics', 'Cardio', 'Community'],
    },
    {
      id: 5,
      name: 'Yoga & Mobility',
      description: 'Improve flexibility, balance, and mental focus with our premium yoga classes.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
      level: 'All Levels',
      duration: '60-75 min',
      features: ['Vinyasa Flow', 'Power Yoga', 'Meditation', 'Stretching'],
    },
    {
      id: 6,
      name: 'Personal Training',
      description: 'One-on-one coaching tailored to your specific goals with elite trainers.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
      level: 'All Levels',
      duration: '60 min',
      features: ['Custom Workouts', 'Nutrition Plans', 'Progress Tracking', 'Motivation'],
    },
  ];

  const categories = ['All', 'Strength', 'Cardio', 'Flexibility', 'Personal'];

  return (
    <div className="bg-black min-h-screen pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-1 bg-red-600/20 text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">
              Our Programs
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              FIND YOUR <span className="text-red-600">PROGRAM</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Whether you're a beginner or an elite athlete, we have the perfect program to help you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  index === 0
                    ? 'bg-red-600 text-white'
                    : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Programs */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="group bg-gradient-to-br from-zinc-900 to-zinc-800/50 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider">
                      {program.level}
                    </span>
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium">
                      {program.duration}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
                    {program.name}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-zinc-800 text-gray-400 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <Link
                    to="/pricing"
                    className="inline-flex items-center justify-center w-full py-3 bg-zinc-800 hover:bg-red-600 text-white font-semibold rounded-sm transition-all duration-300 group-hover:bg-red-600"
                  >
                    Get Started
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Training CTA */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80)' }}
        />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-10 border border-zinc-700 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              NEED A CUSTOM PROGRAM?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Our expert trainers can create a personalized program tailored to your specific goals, schedule, and fitness level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-sm hover:shadow-2xl hover:shadow-red-600/40 transition-all duration-300"
              >
                Consult Trainer
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-sm hover:border-red-500 hover:text-red-500 transition-all duration-300"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
