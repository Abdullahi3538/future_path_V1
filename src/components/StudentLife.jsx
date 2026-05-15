import { motion } from 'framer-motion';

export default function StudentLife() {
  const activities = [
    {
      title: 'Computer & IT Faculty',
      description: 'Cutting-edge programs in software development, cybersecurity, AI, and data science. 10+ labs equipped with modern technology and supported by tech innovation centers.',
      icon: '💻',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Engineering Faculty',
      description: 'Advanced engineering programs with hands-on laboratory experience. Research facilities and collaboration with international engineering organizations.',
      icon: '⚙️',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      title: 'Medicine & Health Sciences',
      description: 'World Directory of Medical Schools recognized program. Clinical simulation labs, medical research centers, and postgraduate opportunities.',
      icon: '⚕️',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Economics & Management',
      description: 'Business leadership programs including MBA in Hospital Management, business analytics, and financial technology. Industry partnerships and internships.',
      icon: '📊',
      color: 'from-pink-500 to-pink-600',
    },
    {
      title: 'Agricultural Sciences',
      description: 'Veterinary and agricultural programs with practical field experience. Research initiatives supporting Somalia\'s agricultural development.',
      icon: '🌱',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Education Faculty',
      description: 'Teacher training and educational leadership programs. Preparing educators for excellence in quality teaching and curriculum development.',
      icon: '📚',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      className="my-16"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">JUST's 5 Faculties & 35+ Programs</h2>
        <p className="text-gray-600 text-lg">Quality-oriented education across diverse academic disciplines</p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {activities.map((activity, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
            className={`bg-gradient-to-br ${activity.color} text-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all`}
          >
            <div className="text-5xl mb-4">{activity.icon}</div>
            <h3 className="text-2xl font-bold mb-3">{activity.title}</h3>
            <p className="opacity-90">{activity.description}</p>
            
            <motion.button
              className="mt-6 bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-2 px-6 rounded-full transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More →
            </motion.button>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Stats */}
      <motion.div
        className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <p className="text-4xl font-bold text-blue-600">4,800+</p>
          <p className="text-gray-700 font-semibold mt-2">Students</p>
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <p className="text-4xl font-bold text-blue-600">2,800+</p>
          <p className="text-gray-700 font-semibold mt-2">Graduates</p>
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <p className="text-4xl font-bold text-blue-600">450+</p>
          <p className="text-gray-700 font-semibold mt-2">International Exams</p>
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <p className="text-4xl font-bold text-blue-600">2011</p>
          <p className="text-gray-700 font-semibold mt-2">Established</p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
