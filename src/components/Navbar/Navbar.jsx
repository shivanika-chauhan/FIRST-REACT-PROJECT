import React, { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa6";
import { HiShoppingBag } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  useEffect(()=>{
const handleScroll = ()=>{
  setIsScrolled(window.scrollY > 10)
}
window.addEventListener('scroll',handleScroll);
return()=> window.removeEventListener('scroll', handleScroll)
  },[])

  return (
<header
  className={`fixed bg-white top-0 right-0 left-0 z-50 ${
    isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,0.08)]" : ""
  }`}
>
      <nav className="flex justify-between max-w-[1400px] mx-auto md:h-[14vh] h-[12vh] items-center px-10">
        {/* Logo */}
        <Link to="/" className="text-3xl font-semibold">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </Link>

        {/* Desktop Menu */}
        <ul className="md:flex items-center gap-x-10 hidden">
          <li>
            <a href="#" className="font-semibold tracking-wider text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              About us
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Process
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Contact us
            </a>
          </li>
        </ul>

        {/* Right Side Icons */}
        <div className="flex items-center gap-x-5">
          {/* Search (Desktop only) */}
          <div className="md:flex border-2 border-orange-500 rounded-full overflow-hidden hidden">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-lg">
              <FaSearch />
            </button>
          </div>

          <a href="#" className="text-zinc-800 text-2xl">
            <FaHeart />
          </a>
          <a href="#" className="text-zinc-800 text-2xl">
            <HiShoppingBag />
          </a>

          {/* Mobile Menu Button */}
          <button
            className="text-zinc-800 text-3xl md:hidden"
            onClick={toggleMenu}
          >
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden absolute flex flex-col items-center gap-y-6 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl p-10 top-[80px] left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
            showMenu ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <li>
            <a href="#" className="font-semibold tracking-wider text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              About us
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Process
            </a>
          </li>
          <li>
            <a href="#" className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500">
              Contact us
            </a>
          </li>
        <li className="flex border-2 border-orange-500 rounded-full overflow-hidden w-full bg-white">
  <input
    type="text"
    placeholder="Search..."
    className="flex-1 h-[5vh] px-3 focus:outline-none bg-white"
  />
  <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-lg">
    <FaSearch />
  </button>
</li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
