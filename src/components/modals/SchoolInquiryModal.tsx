import Modal from '../common/Modal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SchoolInquiryModal = ({ isOpen, onClose }: Props) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your inquiry has been recorded. (Backend link pending)");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Partner with Gnaana EdTech">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">School Name *</label>
          <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Contact Person *</label>
            <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Designation *</label>
            <input required type="text" placeholder="e.g. Principal" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Email *</label>
            <input required type="email" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
            <input type="tel" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">City / Location *</label>
          <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-brand-primary" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Classes Interested In</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-300"><input type="checkbox" className="rounded bg-brand-dark border-white/10 text-brand-primary" /> Primary (1-5)</label>
            <label className="flex items-center gap-2 text-sm text-gray-300"><input type="checkbox" className="rounded bg-brand-dark border-white/10 text-brand-primary" /> Middle (6-8)</label>
            <label className="flex items-center gap-2 text-sm text-gray-300"><input type="checkbox" className="rounded bg-brand-dark border-white/10 text-brand-primary" /> High (9-10)</label>
          </div>
        </div>
        <button type="submit" className="w-full mt-4 py-3 bg-brand-primary hover:bg-blue-600 text-white rounded-lg font-bold transition-colors shadow-lg shadow-brand-primary/20">
          Submit Request
        </button>
      </form>
    </Modal>
  );
};

export default SchoolInquiryModal;