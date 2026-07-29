import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Atom, BookOpen, Rocket, Users, Target, School } from 'lucide-react';

const HomePage = () => {
  // Container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const overviewCards = [
    {
      title: 'Robo Vedha',
      description: 'Hands-on Robotics, Python, and AI training for individuals and schools.',
      icon: <Cpu size={32} className="text-brand-primary" />,
      path: '/robo-vedha',
      color: 'from-blue-500/20 to-transparent'
    },
    {
      title: 'STEM Training',
      description: 'Interactive offline workshops and online modules to build real-world engineering skills.',
      icon: <Atom size={32} className="text-brand-accent" />,
      path: '/stem',
      color: 'from-purple-500/20 to-transparent'
    },
    {
      title: 'Expert Tuitions',
      description: 'Specialized offline tuitions for Intermediate Chemistry, Advanced Math, and complex topics.',
      icon: <BookOpen size={32} className="text-emerald-500" />,
      path: '/tuitions',
      color: 'from-emerald-500/20 to-transparent'
    }
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[85vh]">
      
      {/* Hero Section */}
      <motion.div 
        className="text-center max-w-4xl mx-auto mb-20 pt-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-primary text-sm font-semibold mb-6">
          <Rocket size={16} /> Shaping the Future of Education
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
          Learn. Build. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
            Innovate.
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Gnaana EdTech bridges the gap between traditional learning and future-ready technology. From Advanced Math to Artificial Intelligence, we empower students to lead tomorrow.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/robo-vedha" 
            className="w-full sm:w-auto px-8 py-3.5 bg-brand-primary hover:bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-brand-primary/20 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            Explore Robo Vedha <ArrowRight size={18} />
          </Link>
          <Link 
            to="/stem" 
            className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold backdrop-blur-sm transition-all flex items-center justify-center gap-2"
          >
            View STEM Programs
          </Link>
        </div>
      </motion.div>

      {/* Overview Cards Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {overviewCards.map((card, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Link 
              to={card.path}
              className="block group relative h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/10 overflow-hidden"
            >
              {/* Subtle background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="mb-6 inline-block p-3 bg-white/5 rounded-xl border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between">
                  {card.title}
                  <ArrowRight size={20} className="text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {card.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Mini Stats / Why Us Bottom Banner */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="w-full max-w-6xl mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 text-center border-t border-white/10 pt-10"
      >
        <div className="p-4">
          <div className="flex justify-center text-brand-primary mb-2"><Users size={24} /></div>
          <div className="font-bold text-xl text-white">500+</div>
          <div className="text-sm text-gray-400">Students Trained</div>
        </div>
        <div className="p-4">
          <div className="flex justify-center text-brand-accent mb-2"><School size={24} /></div>
          <div className="font-bold text-xl text-white">10+</div>
          <div className="text-sm text-gray-400">School Partners</div>
        </div>
        <div className="p-4">
          <div className="flex justify-center text-emerald-500 mb-2"><Cpu size={24} /></div>
          <div className="font-bold text-xl text-white">100%</div>
          <div className="text-sm text-gray-400">Hands-on Learning</div>
        </div>
        <div className="p-4">
          <div className="flex justify-center text-blue-400 mb-2"><Target size={24} /></div>
          <div className="font-bold text-xl text-white">Expert</div>
          <div className="text-sm text-gray-400">Mentorship</div>
        </div>
      </motion.div>

    </div>
  );
};

export default HomePage;