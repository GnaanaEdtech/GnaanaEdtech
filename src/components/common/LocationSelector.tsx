import { MapPin } from 'lucide-react';

const LocationSelector = () => {
  return (
    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-max">
      <MapPin size={18} className="text-brand-primary" />
      <select className="bg-transparent text-white focus:outline-none appearance-none cursor-pointer pr-4 font-medium">
        <option value="vijayawada" className="bg-brand-dark">Vijayawada Center</option>
        <option value="online" className="bg-brand-dark" disabled>Online (Coming Soon)</option>
      </select>
    </div>
  );
};

export default LocationSelector;