import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'

const Navbaar = () => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">

      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-3xl font-bold">
            Kumar<span className="text-green-500">Finance</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 text-lg font-semibold">

            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-red-500"
                  : "hover:text-blue-600"
              }
            >
              <li>Home</li>
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-red-500"
                  : "hover:text-blue-600"
              }
            >
              <li>About</li>
            </NavLink>

            <NavLink
              to="/service"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-red-500"
                  : "hover:text-blue-600"
              }
            >
              <li>Service</li>
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-red-500"
                  : "hover:text-blue-600"
              }
            >
              <li>Contact</li>
            </NavLink>

          </ul>
        </nav>

        {/* Desktop Button */}
        <Link
          to="/enquiryform"
          className="hidden md:block"
        >
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">

            <Phone size={18} />

            Enquiry Form

          </button>
        </Link>

        {/* Mobile Menu Button */}

        <button
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {
            isOpen
              ?
              <X size={30} />
              :
              <Menu size={30} />
          }
        </button>

      </div>

      {/* Mobile Menu */}

      {
        isOpen && (

          <div className="md:hidden bg-white shadow-lg">

            <ul className="flex flex-col items-center gap-6 py-6 text-lg font-semibold">

              <NavLink to="/" onClick={() => setIsOpen(false)}>
                <li>Home</li>
              </NavLink>

              <NavLink to="/about" onClick={() => setIsOpen(false)}>
                <li>About</li>
              </NavLink>

              <NavLink to="/service" onClick={() => setIsOpen(false)}>
                <li>Service</li>
              </NavLink>

              <NavLink to="/contact" onClick={() => setIsOpen(false)}>
                <li>Contact</li>
              </NavLink>

              <Link
                to="/enquiryform"
                onClick={() => setIsOpen(false)}
              >
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2">

                  <Phone size={18} />

                  Enquiry Form

                </button>
              </Link>

            </ul>

          </div>

        )
      }

    </header>
  )
}

export default Navbaar