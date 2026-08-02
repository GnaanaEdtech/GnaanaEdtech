const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-brand-dark/50 backdrop-blur-sm py-8 mt-auto z-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Gnaana EdTech PVT LTD. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;