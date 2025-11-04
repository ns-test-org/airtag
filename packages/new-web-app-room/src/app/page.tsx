'use client';

import { useEffect, useState } from 'react';

export default function AirTagIntro() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      title: "Find My Network",
      description: "Tap into the power of hundreds of millions of Apple devices to help locate your items",
      icon: "🌐"
    },
    {
      title: "Precision Finding",
      description: "Get precise directions to your AirTag with visual, audio, and haptic guidance",
      icon: "🎯"
    },
    {
      title: "Privacy First",
      description: "Your location data and history are never stored on AirTag or shared with Apple",
      icon: "🔒"
    },
    {
      title: "Water Resistant",
      description: "IP67 rated to withstand splashes, rain, and brief submersion in water",
      icon: "💧"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-3xl">📍</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AirTag
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Lose your knack for losing things. Keep track of and find your items alongside friends and devices in the Find My app.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold transition-colors">
              Learn More
            </button>
            <button className="px-8 py-4 border border-white/30 hover:border-white/50 rounded-full text-lg font-semibold transition-colors">
              Watch Video
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Powerful Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-500 cursor-pointer ${
                  activeFeature === index
                    ? 'bg-gradient-to-br from-blue-600/30 to-purple-600/30 scale-105'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
                onClick={() => setActiveFeature(index)}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            How AirTag Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-2xl">
                1
              </div>
              <h3 className="text-xl font-semibold">Attach</h3>
              <p className="text-gray-300">
                Attach AirTag to your keys, bag, or any item you want to keep track of
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                2
              </div>
              <h3 className="text-xl font-semibold">Track</h3>
              <p className="text-gray-300">
                Use the Find My app to see your item's current or last known location
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-green-600 rounded-full flex items-center justify-center text-2xl">
                3
              </div>
              <h3 className="text-xl font-semibold">Find</h3>
              <p className="text-gray-300">
                Play a sound, get directions, or use Precision Finding to locate your item
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Tech Specs
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Dimensions</h3>
                <p className="text-gray-300">1.26 inches (32 mm) diameter × 0.31 inch (8.0 mm) thick</p>
              </div>
              
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Weight</h3>
                <p className="text-gray-300">0.39 ounce (11 grams)</p>
              </div>
              
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Battery</h3>
                <p className="text-gray-300">User-replaceable CR2032 coin cell battery</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Connectivity</h3>
                <p className="text-gray-300">Bluetooth for proximity finding, NFC tap for Lost Mode</p>
              </div>
              
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Water Resistance</h3>
                <p className="text-gray-300">IP67 (maximum depth of 1 meter up to 30 minutes)</p>
              </div>
              
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-lg font-semibold text-blue-400">Compatibility</h3>
                <p className="text-gray-300">iPhone and iPad with iOS 14.5 or later</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Never Lose Track Again
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join millions of people who use AirTag to keep track of their most important items.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-black hover:bg-gray-100 rounded-full text-lg font-semibold transition-colors">
              Buy AirTag
            </button>
            <button className="px-8 py-4 border border-white/30 hover:border-white/50 rounded-full text-lg font-semibold transition-colors">
              Find My App
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Apple Inc. All rights reserved. AirTag and Find My are trademarks of Apple Inc.
          </p>
        </div>
      </footer>
    </div>
  );
}

