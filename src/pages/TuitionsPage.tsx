import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, TestTube, Calculator, Zap, Lightbulb } from 'lucide-react';
import { academicStreams, specialTopics } from '../data/tuitionData';
import InProgressModal from '../components/modals/InProgressModal';

const TuitionsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper to render dynamic icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TestTube': return <TestTube className="text-emerald-400" size={24} />;
      case 'Calculator': return <Calculator className="text-brand-primary" size={24} />;
      case 'Zap': return <Zap className="text-yellow-400" size={24} />;
      default: return <BookOpen className="text-gray-400" size={24} />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Expert Offline Tuitions
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Focused, batch-based learning for intermediate sciences and specialized advanced topics at our Vijayawada center.
        </p>
      </div>

      {/* Academic Streams Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4 flex items-center gap-2">
          <BookOpen className="text-brand-primary" /> Academic Subject Streams
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {academicStreams.map((stream, idx) => (
            <motion.div 
              key={stream.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-b from-white/10 to-transparent border border-white/10 p-6 rounded-2xl hover:border-brand-primary/50 transition-colors"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-4">
                {getIcon(stream.icon)}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{stream.subject}</h3>
              <p className="text-xs font-semibold text-brand-primary mb-4">{stream.level}</p>
              <p className="text-sm text-gray-400 mb-6">{stream.description}</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-semibold transition-colors border border-white/10"
              >
                Inquire Batch Timings
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Special Topics Section */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4 flex items-center gap-2">
          <Lightbulb className="text-brand-accent" /> Special Topic Sessions
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {specialTopics.map((topic, idx) => (
            <motion.div 
              key={topic.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + (idx * 0.1) }}
              className="flex flex-col sm:flex-row gap-6 bg-white/5 border border-white/10 p-6 rounded-2xl items-start sm:items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white">{topic.topic}</h3>
                  <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-brand-accent/20 text-brand-accent">
                    {topic.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{topic.description}</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-2.5 bg-brand-accent hover:bg-purple-600 text-white rounded-xl font-bold text-sm whitespace-nowrap transition-colors shadow-lg shadow-brand-accent/20"
              >
                Book Seat
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <InProgressModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default TuitionsPage;