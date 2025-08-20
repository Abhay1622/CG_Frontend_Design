import Image from "next/image";

export default function Home() {
  return (
    import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const pyramidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP animations for floating 3D elements
    if (cubeRef.current) {
      gsap.to(cubeRef.current, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
      gsap.to(cubeRef.current, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }

    if (sphereRef.current) {
      gsap.to(sphereRef.current, {
        rotation: -360,
        duration: 15,
        repeat: -1,
        ease: "none"
      });
      gsap.to(sphereRef.current, {
        y: -15,
        x: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }

    if (pyramidRef.current) {
      gsap.to(pyramidRef.current, {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none"
      });
      gsap.to(pyramidRef.current, {
        y: -25,
        x: -15,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(147, 51, 234, 0.3)",
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Floating 3D Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Cube */}
        <div 
          ref={cubeRef}
          className="absolute top-20 left-20 w-20 h-20 opacity-30"
          style={{
            background: 'linear-gradient(45deg, #8b5cf6, #a855f7)',
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
          }}
        ></div>

        {/* Sphere */}
        <div 
          ref={sphereRef}
          className="absolute top-40 right-32 w-16 h-16 rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #f59e0b, #d97706)',
            boxShadow: '0 0 25px rgba(245, 158, 11, 0.6)'
          }}
        ></div>

        {/* Pyramid */}
        <div 
          ref={pyramidRef}
          className="absolute bottom-40 left-40 w-0 h-0 opacity-35"
          style={{
            borderLeft: '15px solid transparent',
            borderRight: '15px solid transparent',
            borderBottom: '25px solid #ec4899',
            filter: 'drop-shadow(0 0 15px rgba(236, 72, 153, 0.7))'
          }}
        ></div>
      </div>

      {/* Main Content */}
      <motion.div 
        className="relative z-10 container mx-auto px-6 py-20 flex items-center justify-center min-h-screen"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl text-center">
          {/* Main Heading */}
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight"
            variants={itemVariants}
          >
            3D<span className="text-purple-400">imli</span>
          </motion.h1>

          {/* Subheading */}
          <motion.h2 
            className="text-2xl md:text-4xl font-light text-gray-300 mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Bringing Ideas to Life in
            <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-medium">
              {" "}Three Dimensions
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p 
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Transform your vision into stunning 3D experiences. From concept to creation, 
            we craft immersive digital worlds that captivate and inspire.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            variants={itemVariants}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full text-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Start Your Project
            </motion.button>
            
            <motion.button
              className="px-8 py-4 border-2 border-purple-400 text-purple-300 font-semibold rounded-full text-lg hover:bg-purple-400 hover:text-white transition-all duration-300"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              View Portfolio
            </motion.button>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left"
            variants={itemVariants}
          >
            {[
              {
                title: "3D Modeling",
                description: "High-quality 3D models crafted with precision and attention to detail",
                icon: "🎯"
              },
              {
                title: "Animation",
                description: "Smooth, engaging animations that bring your ideas to life",
                icon: "⚡"
              },
              {
                title: "Visualization",
                description: "Stunning visual representations for any industry or purpose",
                icon: "👁️"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
    </div>
  );
};

export default HeroSection;
  );
}
