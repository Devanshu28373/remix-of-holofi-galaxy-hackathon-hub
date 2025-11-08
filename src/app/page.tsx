"use client";

import GalaxyBackground from "@/components/GalaxyBackground";
import HolographicOrb from "@/components/HolographicOrb";
import HoloCard from "@/components/HoloCard";
import { Calendar, Trophy, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Galaxy Background */}
      <GalaxyBackground />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start pt-20 px-4">
        
        {/* Hero Section with Holographic Orb */}
        <div className="flex flex-col items-center mb-16">
          <HolographicOrb />
          
          <h1 className="text-6xl md:text-8xl text-center mt-8 mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 neon-text !font-(family-name:--font-source-sans-3) !font-light !opacity-100">
            HACKATHON HUB
          </h1>
          
          <p className="text-xl md:text-2xl text-cyan-200/80 text-center max-w-2xl mb-8 font-light">
            Enter the quantum realm of innovation. Build the future in 48 hours.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center">
            <button className="cosmic-btn px-8 py-4 rounded-full flex items-center gap-2">
              <Zap size={20} />
              Register Now
            </button>
            <button className="px-8 py-4 rounded-full border-2 border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10 transition-all duration-300 font-semibold uppercase tracking-wider backdrop-blur-sm">
              View Schedule
            </button>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full mb-20">
          
          <HoloCard title="Event Info" delay={0}>
            <div className="flex items-start gap-3">
              <Calendar className="text-cyan-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <p className="font-semibold text-cyan-300">March 15-17, 2025</p>
                <p className="text-sm">48 hours of pure innovation</p>
              </div>
            </div>
          </HoloCard>

          <HoloCard title="Prizes" delay={0.2}>
            <div className="flex items-start gap-3">
              <Trophy className="text-purple-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <p className="font-semibold text-purple-300">$50,000 Total</p>
                <p className="text-sm">Multiple categories & awards</p>
              </div>
            </div>
          </HoloCard>

          <HoloCard title="Participants" delay={0.4}>
            <div className="flex items-start gap-3">
              <Users className="text-pink-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <p className="font-semibold text-pink-300">500+ Hackers</p>
                <p className="text-sm">Global community united</p>
              </div>
            </div>
          </HoloCard>

          <HoloCard title="Tech Stack" delay={0.6}>
            <div className="flex items-start gap-3">
              <Zap className="text-cyan-400 mt-1 flex-shrink-0" size={24} />
              <div>
                <p className="font-semibold text-cyan-300">Any Technology</p>
                <p className="text-sm">AI, Web3, IoT, & more</p>
              </div>
            </div>
          </HoloCard>

        </div>

        {/* Large Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full mb-20">
          
          <HoloCard title="🚀 Mission Briefing" delay={0.8}>
            <p className="leading-relaxed">
              Welcome to the most ambitious hackathon of 2025. You'll collaborate with brilliant minds, 
              push technological boundaries, and create solutions that matter. Whether you're into AI, 
              blockchain, IoT, or full-stack development, this is your launchpad.
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                Mentorship from industry leaders
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full" />
                24/7 workspace access
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-pink-400 rounded-full" />
                Free food & energy drinks
              </li>
            </ul>
          </HoloCard>

          <HoloCard title="⚡ Challenge Tracks" delay={1}>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-transparent border-l-2 border-cyan-400">
                <p className="font-semibold text-cyan-300">AI & Machine Learning</p>
                <p className="text-xs opacity-75">Build intelligent systems that learn and adapt</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-transparent border-l-2 border-purple-400">
                <p className="font-semibold text-purple-300">Web3 & Blockchain</p>
                <p className="text-xs opacity-75">Decentralize the future with smart contracts</p>
              </div>
              <div className="p-3 rounded-lg bg-gradient-to-r from-pink-500/10 to-transparent border-l-2 border-pink-400">
                <p className="font-semibold text-pink-300">Social Impact</p>
                <p className="text-xs opacity-75">Technology for good, create meaningful change</p>
              </div>
            </div>
          </HoloCard>

        </div>

        {/* Footer */}
        <div className="text-center text-cyan-400/60 text-sm pb-10">
          <p>Powered by holographic technology • Transmission from Sector 7G</p>
        </div>

      </div>
    </div>);

}