import React from 'react';
import Modal from '../common/Modal';
import { Wrench } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const InProgressModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Registration">
      <div className="flex flex-col items-center justify-center text-center py-6">
        <div className="w-16 h-16 bg-brand-primary/20 rounded-full flex items-center justify-center mb-4">
          <Wrench className="text-brand-primary" size={32} />
        </div>
        <h4 className="text-xl font-bold text-white mb-2">Build in Progress!</h4>
        <p className="text-gray-400">
          Our online registration portal is currently under construction. Please check back soon or visit our Vijayawada center.
        </p>
        <button 
          onClick={onClose}
          className="mt-6 w-full py-2 bg-brand-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          Got it, take me back
        </button>
      </div>
    </Modal>
  );
};

export default InProgressModal;