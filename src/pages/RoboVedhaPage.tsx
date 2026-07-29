import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, School, CheckCircle, Clock } from 'lucide-react';
import { individualCourses, schoolCurriculum } from '../data/roboVedhaCourses';
import LocationSelector from '../components/common/LocationSelector';
import InProgressModal from '../components/modals/InProgressModal';
import SchoolInquiryModal from '../components/modals/SchoolInquiryModal';

const RoboVedhaPage = () => {
  const [activeTab, setActiveTab] = useState<'individual' | 'school'>('individual');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isSchoolFormOpen, setIsSchoolFormOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto py-8">
      
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent mb-4">
          Robo Vedha
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Empowering the next generation with hands-on Robotics, Python, and Artificial Intelligence education.
        </p>
      </div>

      {/* Custom Tab Switcher */}
      <div className="flex justify-center mb-12">
        <div className="bg-white/5 border border-white/10 p-1 rounded-full flex gap-1">
          <button
            onClick={() => setActiveTab('individual')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'individual' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <User size={16} /> Individual Student
          </button>
          <button
            onClick={() => setActiveTab('school')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'school' ? 'bg-brand-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <School size={16} /> School / Institution
          </button>
        </div>
      </div>

      {/* TAB CONTENT: Individual */}
      {activeTab === 'individual' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold">Available Courses</h2>
            <LocationSelector />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {individualCourses.map((course) => (
              <div key={course.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group">
                <div className="flex gap-2 mb-4">
                  {course.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-2 py-1 bg-brand-primary/20 text-brand-primary rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-brand-primary transition-colors">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-6">{course.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-300 mb-6">
                  <span className="flex items-center gap-1"><User size={14} className="text-brand-accent"/> {course.level}</span>
                  <span className="flex items-center gap-1"><Clock size={14} className="text-brand-accent"/> {course.duration}</span>
                </div>
                <button 
                  onClick={() => setIsRegisterOpen(true)}
                  className="w-full py-2 bg-white/10 hover:bg-brand-primary text-white rounded-lg font-medium transition-colors border border-white/10 hover:border-transparent"
                >
                  Register Here
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* TAB CONTENT: School */}
      {activeTab === 'school' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 border border-white/10 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Bring Future-Tech to Your School</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              We partner directly with schools to integrate structured Robotics and AI training into your academic calendar. We provide the trainers, the kits, and the curriculum.
            </p>
            <button 
              onClick={() => setIsSchoolFormOpen(true)}
              className="px-8 py-3 bg-brand-primary hover:bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-brand-primary/20 transition-all hover:scale-105"
            >
              Request School Tie-up
            </button>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle className="text-brand-accent" /> Curriculum Integration Plan
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-300">
                <thead className="bg-white/5 border-b border-white/10 text-gray-100 uppercase">
                  <tr>
                    <th className="px-6 py-4 rounded-tl-lg">Class Level</th>
                    <th className="px-6 py-4">Structure</th>
                    <th className="px-6 py-4 rounded-tr-lg">Key Topics Taught</th>
                  </tr>
                </thead>
                <tbody>
                  {schoolCurriculum.map((item, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-semibold text-white">{item.classLevel}</td>
                      <td className="px-6 py-4">{item.sessions}</td>
                      <td className="px-6 py-4">{item.topics}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* Modals */}
      <InProgressModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
      <SchoolInquiryModal isOpen={isSchoolFormOpen} onClose={() => setIsSchoolFormOpen(false)} />

    </div>
  );
};

export default RoboVedhaPage;