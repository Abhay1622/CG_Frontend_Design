'use client'
import { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, Code, Palette, Zap, ShoppingCart, User, Tag, Download, Search, Grid3X3 } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  
  const strings = [
    'Instant Payouts, Full Control,'
  ];

  useEffect(() => {
    const currentString = strings[currentStringIndex];
    
    if (currentIndex < currentString.length) {
      const timeout = setTimeout(() => {
        setText(currentString.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentIndex(0);
        setText('');
        setCurrentStringIndex((prev) => (prev + 1) % strings.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, currentStringIndex, strings]);

  const floatingElements = [
    { icon: ShoppingCart, delay: 0, x: '5%', y: '15%', color: 'from-green-400/20 to-emerald-500/20', iconColor: 'text-green-400', borderColor: 'border-green-500/30' },
    { icon: User, delay: 1, x: '85%', y: '25%', color: 'from-purple-400/20 to-violet-500/20', iconColor: 'text-purple-400', borderColor: 'border-purple-500/30' },
    { icon: Tag, delay: 2, x: '10%', y: '75%', color: 'from-orange-400/20 to-amber-500/20', iconColor: 'text-orange-400', borderColor: 'border-orange-500/30' },
    { icon: Download, delay: 3, x: '80%', y: '70%', color: 'from-cyan-400/20 to-blue-500/20', iconColor: 'text-cyan-400', borderColor: 'border-cyan-500/30' },
    { icon: Search, delay: 4, x: '90%', y: '50%', color: 'from-blue-400/20 to-indigo-500/20', iconColor: 'text-blue-400', borderColor: 'border-blue-500/30' },
    { icon: Grid3X3, delay: 5, x: '15%', y: '45%', color: 'from-pink-400/20 to-rose-500/20', iconColor: 'text-pink-400', borderColor: 'border-pink-500/30' },
  ];

  return (
    <section className="relative min-h-screen flex my-auto justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100">
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '6s' }}></div>
      </div>

      {/* Floating Icon Elements */}
      {floatingElements.map(({ icon: Icon, delay, x, y, color, iconColor, borderColor }, index) => (
        <div
          key={index}
          className="absolute hidden lg:block animate-bounce"
          style={{
            left: x,
            top: y,
            animationDelay: `${delay}s`,
            animationDuration: '4s'
          }}
        >
          <div className={`w-16 h-16 bg-gradient-to-r ${color} rounded-2xl backdrop-blur-sm border ${borderColor} flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer`}>
            <Icon className={iconColor} size={28} />
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        
        {/* Main Heading */}
        <div className="mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            <span className="block">
              <span className="bg-gradient-to-r bg-black bg-clip-text text-transparent">
                {text}
              </span>
              <span className="border-r-4 border-blue-500 animate-pulse ml-2"></span>
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
          Your one-stop digital platform for 3D models and digital creations.
          <br />
          <span className="text-gray-500">Join our community of creators and collectors today.</span>
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          <button className="group px-10 py-5 bg-[#0284C7] rounded-full text-white font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-3">
            <span>Explore all products</span>
          </button>
          
          
        </div>

        
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-100 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;