import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-red-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold">Mi App</div>
        
        {/* Menú de navegación para desktop */}
        <div className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-black transition-colors duration-200">Inicio</a>
          <a href="#" className="hover:text-black transition-colors duration-200">Servicios</a>
          <a href="#" className="hover:text-black transition-colors duration-200">Contacto</a>
        </div>
        
        {/* Botón menú móvil */}
        <button 
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>
      
      {/* Menú móvil con animación */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container mx-auto py-4 flex flex-col space-y-3 bg-red-700 rounded-lg">
          <a href="#" className="hover:bg-black transition-colors duration-200 py-2 px-4 rounded">Inicio</a>
          <a href="#" className="hover:bg-black transition-colors duration-200 py-2 px-4 rounded">Servicios</a>
          <a href="#" className="hover:bg-black transition-colors duration-200 py-2 px-4 rounded">Contacto</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
