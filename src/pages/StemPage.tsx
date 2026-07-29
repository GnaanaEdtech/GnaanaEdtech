import { useState } from 'react';
import { motion } from 'framer-motion';
import { Atom, Settings, Laptop, ArrowRight } from 'lucide-react';
import { stemPrograms } from '../data/stemCourses';
import InProgressModal from '../components/modals/InProgressModal';

const StemPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-brand-accent/20 rounded-full">
            <Atom size={40} className="text-brand-accent" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          STEM Training Programs
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Bridge the gap between textbook theory and real-world application with our hands-on Science, Technology, Engineering, and Mathematics modules.
        </p>
      </div>

      {/* Course Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stemPrograms.map((program, index) => (
          <motion.div 
            key={program.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                program.mode.includes('Online') 
                  ? 'bg-emerald-500/20 text-emerald-400' 
                  : 'bg-brand-primary/20 text-brand-primary'
              }`}>
                {program.mode}
              </span>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                {program.mode.includes('Online') ? <Laptop size={12}/> : <Settings size={12}/>}
                {program.duration}
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-3">{program.title}</h3>
            <p className="text-gray-400 mb-6 flex-grow">{program.description}</p>
            
            <div className="mb-6 space-y-2">
              {program.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  {feature}
                </div>
              ))}
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full py-3 bg-white/5 hover:bg-brand-primary text-white border border-white/10 hover:border-transparent rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
            >
              Enroll Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>

      <InProgressModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default StemPage;