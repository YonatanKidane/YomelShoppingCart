import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full bg-gray-900 text-white px-4 py-3 flex items-center justify-between fixed top-0 left-0 z-50">
      <div className="text-xl font-bold">🛒 Yo-Mel Shopping Cart</div>

      {/* Hamburger Menu Button */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          {isOpen ? (
            <FiX className="text-2xl" />
          ) : (
            <FiMenu className="text-2xl" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <ul
        className={`md:flex md:items-center gap-6 ${
          isOpen ? "block" : "hidden"
        } absolute md:static top-full left-0 w-full md:w-auto bg-gray-900 md:bg-transparent px-4 py-3 md:p-0 z-40`}
      >
        <li>
          <a href="#" className="hover:text-yellow-300">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-yellow-300">
            Shop
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-yellow-300">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
