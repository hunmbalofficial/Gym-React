import { Link } from 'react-router-dom';

const Trainers = () => {
  const trainers = [
    {
      name: 'Marcus Stone',
      role: 'Head Strength Coach',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
      specialty: 'Powerlifting & Strength',
      experience: '15+ Years',
      certifications: ['NSCA-CSCS', 'USA Weightlifting', 'StrongFirst'],
      bio: 'Former competitive powerlifter with multiple records. Marcus brings unmatched expertise in strength development.',
    },
    {
      name: 'Sarah Chen',
      role: 'Nutrition Specialist',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
      specialty: 'Diet & Nutrition',
      experience: '12+ Years',
      certifications: ['ISSN-SNS', 'Precision Nutrition', 'RD'],
      bio: 'Registered dietitian specializing in sports nutrition and performance fueling.',
    },
    {
      name: 'Derek Thompson',
      role: 'HIIT Expert',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
      specialty: 'Cardio & Conditioning',
      experience: '10+ Years',
      certifications: ['ACSM-CPT', 'CrossFit L2', 'TRX'],
      bio: 'Former athlete turned fitness coach, Derek specializes in high-intensity training and endurance.',
    },
    {
      name: 'Amanda Rivers',
      role: 'Yoga & Flexibility',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&q=80',
      specialty: 'Mobility & Recovery',
      experience: '8+ Years',
      certifications: ['RYT-500', 'FMS', 'FRC'],
      bio: 'Certified yoga instructor focused on mobility, flexibility, and injury prevention.',
    },
    {
      name: 'James Rodriguez',
      role: 'Bodybuilding Coach',
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
      specialty: 'Muscle Building',
      experience: '12+ Years',
      certifications: ['IFBB Pro', 'NASM-CPT', 'ACE'],
      bio: 'IFBB Pro bodybuilder with extensive experience in contest prep and muscle building.',
    },
    {
      name: 'Lisa Martinez',
      role: 'Functional Fitness',
      image: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=600&q=80',
      specialty: 'CrossFit & Functional',
      experience: '9+ Years',
      certifications: ['CrossFit L3', 'Gymnastics', 'USAW'],
      bio: 'CrossFit Games competitor bringing functional fitness expertise to help you move better.',
    },
  ];

  return (
    <div className="bg-black min-h-screen pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-4 py-1 bg-red-600/20 text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">
              Our Team
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              MEET OUR <span className="text-red-600">TRAINERS</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              World-class fitness experts dedicated to your transformation. Our team of certified professionals is here to guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-zinc-900 to-zinc-800/50 rounded-2xl overflow-hidden border border-zinc-800 hover:border-red-600/50 transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                    <p className="text-red-500 font-semibold">{trainer.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-zinc-800 text-gray-400 text-xs rounded-full">
                      {trainer.specialty}
                    </span>
                    <span className="px-3 py-1 bg-red-600/20 text-red-500 text-xs rounded-full">
                      {trainer.experience}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {trainer.bio}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.map((cert, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-zinc-800/80 text-gray-300 text-xs rounded"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Train With Us CTA */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80)' }}
        />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            WANT TO WORK WITH OUR TRAINERS?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Book a session with one of our expert trainers and start your personalized fitness journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pricing"
              className="px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-sm hover:shadow-2xl hover:shadow-red-600/40 transition-all duration-300 hover:scale-105"
            >
              Book a Session
            </Link>
            <Link
              to="/contact"
              className="px-10 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-sm hover:border-red-500 hover:text-red-500 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;
