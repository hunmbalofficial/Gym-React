const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$49',
      period: '/month',
      description: 'Perfect for those just starting their fitness journey',
      features: [
        'Gym Access (6AM - 10PM)',
        'Free Weights Area',
        'Cardio Equipment',
        'Locker Room Access',
        '1 Free Training Session',
        'Free Parking',
      ],
      notIncluded: ['24/7 Access', 'Group Classes', 'Personal Training', 'Sauna'],
      popular: false,
      color: 'red',
    },
    {
      name: 'Premium',
      price: '$99',
      period: '/month',
      description: 'Our most popular plan for serious fitness enthusiasts',
      features: [
        '24/7 Gym Access',
        'All Equipment Access',
        'Unlimited Group Classes',
        '4 Personal Trainer Sessions/mo',
        'Sauna & Steam Room',
        'Nutrition Consultation',
        'Towel Service',
        'Guest Passes (2/month)',
      ],
      notIncluded: ['Private Locker', 'Recovery Sessions'],
      popular: true,
      color: 'red',
    },
    {
      name: 'Elite',
      price: '$199',
      period: '/month',
      description: 'The ultimate fitness experience for maximum results',
      features: [
        'Everything in Premium',
        'Unlimited Personal Training',
        'Custom Meal Plans',
        'Weekly Check-ins',
        'Recovery Sessions',
        'Priority Booking',
        'Private Locker',
        'Unlimited Guest Passes',
        'Spa Services Discount',
        'Exclusive Events Access',
      ],
      notIncluded: [],
      popular: false,
      color: 'red',
    },
  ];

  const faqs = [
    {
      question: 'Can I cancel my membership anytime?',
      answer: 'Yes, you can cancel your membership at any time with 30 days notice. No hidden fees or penalties.',
    },
    {
      question: 'Do you offer trial passes?',
      answer: 'Yes! We offer a free 3-day trial pass so you can experience all our facilities before committing.',
    },
    {
      question: 'Are there any joining fees?',
      answer: 'No joining fees for annual plans. Monthly plans may have a small one-time enrollment fee.',
    },
    {
      question: 'Can I upgrade my plan later?',
      answer: 'Absolutely! You can upgrade or downgrade your plan at any time with prorated charges.',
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
              Membership Plans
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
              CHOOSE YOUR <span className="text-red-600">PLAN</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Flexible plans designed to fit your lifestyle and fitness goals. All plans include access to our premium facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-red-600 shadow-2xl shadow-red-600/20'
                    : 'bg-gradient-to-br from-zinc-900 to-zinc-800/50 border border-zinc-800 hover:border-red-600/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0">
                    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white text-center py-2 font-bold text-sm uppercase tracking-wider">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                  
                  <div className="flex items-baseline mb-8">
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-gray-400 ml-2">{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-gray-300">
                        <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                    {plan.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-start text-gray-600">
                        <svg className="w-5 h-5 text-gray-600 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-4 font-bold text-lg rounded-sm transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:shadow-lg hover:shadow-red-600/40'
                      : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  }`}>
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Discount */}
      <section className="py-16 bg-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-900/30 to-zinc-900 rounded-2xl p-8 border border-red-900/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Save 20% with Annual Plans</h3>
            <p className="text-gray-400 mb-6">Commit to your fitness journey and save money at the same time.</p>
            <button className="px-8 py-3 bg-red-600 text-white font-bold rounded-sm hover:bg-red-700 transition-colors">
              View Annual Plans
            </button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              FREQUENTLY ASKED <span className="text-red-600">QUESTIONS</span>
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden"
              >
                <details className="group">
                  <summary className="flex justify-between items-center p-6 cursor-pointer">
                    <span className="text-lg font-semibold text-white">{faq.question}</span>
                    <span className="ml-6 flex-shrink-0 text-red-500 group-open:rotate-180 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
