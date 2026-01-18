import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Hero() {
  return (
    <>
   

       {/* Hero Section */}
            <section id="home" className="max-w-7xl mx-auto pt-24 mt-24 pb-16 px-4 grid md:grid-cols-2 gap-10 items-center">
              
              {/* Left */}
             <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6">
            স্বাগতম পাহাড়পুর রচিতা হোটেলে
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            ঐতিহাসিক পাহাড়পুরে আপনার আরামদায়ক থাকার জন্য সেরা গন্তব্য। খাবার, থাকা এবং পিকনিকের সম্পূর্ণ ব্যবস্থা।
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-green-700 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-800 transition shadow-lg"
          >
            <Link href="tel:+8801758097908" className="hover:text-green-200 transition">এখনই কল করুন</Link> 
          </button>
             </div>
      
              {/* Right Image */}
              <div>
                <Image
                  src="/paharpur2.jpeg"
                  alt="Food"
                  width={600}
                  height={400}
                  className="rounded-3xl shadow-lg w-full h-auto"
                />
              </div>
      
            </section>
  </>    
  )
}
