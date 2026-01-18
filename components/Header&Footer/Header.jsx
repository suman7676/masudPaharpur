import { Menu, TreePine, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
     const scrollToSection = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <>
    {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white shadow-md">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
               src="/logopaharpur.jpeg"
              alt="পাহাড়পুর রচিতা হোটেল"
               width={80}
               height={80}
               className="text-green-700 "
              />
            
            <h1 className="text-2xl font-bold text-green-800">পাহাড়পুর রচিতা হোটেল</h1>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {['home', 'services', 'rooms', 'food', 'picnic', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`hover:text-green-700 transition ${activeSection === section ? 'text-green-700 font-semibold' : 'text-gray-700'}`}
              >
                {section === 'home' && 'হোম'}
                {section === 'services' && 'সেবাসমূহ'}
                {section === 'rooms' && 'রুম'}
                {section === 'food' && 'খাবার'}
                {section === 'picnic' && 'পিকনিক'}
                {section === 'contact' && 'যোগাযোগ'}
              </button>
            ))}
            {/* <Link href={"/products"}>test</Link> */}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="flex flex-col space-y-4 p-4">
              {['home', 'services', 'rooms', 'food', 'picnic', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-left text-gray-700 hover:text-green-700 transition"
                >
                  {section === 'home' && 'হোম'}
                  {section === 'services' && 'সেবাসমূহ'}
                  {section === 'rooms' && 'রুম'}
                  {section === 'food' && 'খাবার'}
                  {section === 'picnic' && 'পিকনিক'}
                  {section === 'contact' && 'যোগাযোগ'}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
  </>)
}
