
//
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-green-950 via-green-900 to-green-950 text-white py-10 px-4">
      <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            যোগাযোগ করুন
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <Phone className="w-12 h-12 mb-4" />
              <Link href="tel:+8801758097908" className="hover:text-green-200 transition">
              <h3 className="text-xl font-bold mb-2">ফোন</h3>
              +৮৮ ০১৭৫৮০৯৭৯০৮</Link>
              
            </div>
            <div className="flex flex-col items-center text-center">
              <MessageCircle className="w-12 h-12 mb-4" />
              <Link
                 href="https://wa.me/8801758097908?text=Hello%20ami%20apnar%20website%20theke%20message%20korchi"
                    target="_blank"
                     class="whatsapp-btn"
                    >
              <h3 className="text-xl font-bold mb-2">হোয়াটসঅ্যাপ</h3>
              
                   💬 WhatsApp Chat
                  </Link>
              
            </div>
            
            <div className="flex flex-col items-center text-center">
              <Mail className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">ইমেইল</h3>
              <p>masudrana@gmail.com</p>
              
            </div>
            
            <div className="flex flex-col items-center text-center">
              <MapPin className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">ঠিকানা</h3>
              <p>পাহাড়পুর, বদলগাছী</p>
              <p>নওগাঁ, বাংলাদেশ</p>
            </div>
          </div>
          
          
        </div>
      
      <div className="container mx-auto text-center">

        {/* Social Icons */}
        <div className="flex justify-center gap-5 mb-6">
          <Link
            href="https://facebook.com/yourpage"
            target="_blank"
            className="group w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <Facebook className="text-white group-hover:text-white" size={22} />
          </Link>

          <Link
            href="https://instagram.com/yourpage"
            target="_blank"
            className="group w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg"
          >
            <Instagram className="text-white" size={22} />
          </Link>

          <Link
                 href="https://wa.me/8801758097908?text=Hello%20ami%20apnar%20website%20theke%20message%20korchi"
                    target="_blank"
                     className="group w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-blue-600 transition-all duration-300 hover:scale-110 hover:shadow-lg"
                    >
            <MessageCircle className="text-white" size={22} />
          </Link>
        </div>

        {/* Title */}
        <p className="text-2xl font-semibold mb-2">
          পাহাড়পুর রচিতা হোটেল
        </p>

        {/* Subtitle */}
        <p className="text-xl text-green-200 mb-2">
          আপনার বিশ্বস্ত পর্যটন সঙ্গী
        </p>

        {/* Copyright */}
        <p className="text-xl text-green-400">
          © {currentYear} সর্বস্বত্ব সংরক্ষিত
        </p>

      </div>
    </footer>
  );
}

