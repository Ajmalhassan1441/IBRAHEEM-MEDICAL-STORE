'use client';

export default function Features() {
  const features = [
    {
      id: 1,
      icon: "✅",
      title: "Authentic Products",
      description: "100% Original Medicines",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      id: 2,
      icon: "🚚",
      title: "Fast Delivery",
      description: "On time at your door",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      id: 3,
      icon: "🔒",
      title: "Secure Payment",
      description: "100% safe & secure",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      id: 4,
      icon: "📞",
      title: "24/7 Support",
      description: "We are always here",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div
            key={feature.id}
            className={`${feature.bgColor} rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="text-4xl mb-3">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}