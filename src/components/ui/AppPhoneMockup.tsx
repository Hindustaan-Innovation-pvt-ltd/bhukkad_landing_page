"use client";

import React from "react";
import Image from "next/image";
import { MapPin, ChevronDown, Zap, ShieldCheck, Percent, Wifi, Sparkles } from "lucide-react";

interface AppPhoneMockupProps {
  className?: string;
}

export default function AppPhoneMockup({ className = "" }: AppPhoneMockupProps) {
  return (
    <div className={`relative mx-auto select-none w-full ${className}`}>
      {/* Ambient background glow */}
      <div className="absolute -inset-5 bg-gradient-to-tr from-primary/25 via-red-500/15 to-primary/10 rounded-[58px] blur-2xl -z-10 opacity-75 dark:opacity-55" />

      {/* Outer Titanium Frame */}
      <div className="relative rounded-[48px] sm:rounded-[52px] p-[3.5px] bg-gradient-to-b from-[#4a4e58] via-[#22252d] to-[#0d0f14] shadow-[0_28px_70px_-14px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.2)_inset,0_0_0_1.5px_rgba(0,0,0,0.95)] ring-1 ring-black/80">

        {/* Micro-Speaker Earpiece Slit */}
        <div className="absolute top-[2px] left-1/2 -translate-x-1/2 w-12 h-[2px] bg-neutral-900 rounded-full z-40 border-b border-white/10" />

        {/* Antenna Bands */}
        <div className="absolute -left-[3.5px] top-[56px] w-[3.5px] h-[2px] bg-neutral-500/60" />
        <div className="absolute -left-[3.5px] bottom-[68px] w-[3.5px] h-[2px] bg-neutral-500/60" />
        <div className="absolute -right-[3.5px] top-[56px] w-[3.5px] h-[2px] bg-neutral-500/60" />
        <div className="absolute -right-[3.5px] bottom-[68px] w-[3.5px] h-[2px] bg-neutral-500/60" />

        {/* Left Side Buttons (Action + Volume Up/Down) */}
        <div className="absolute -left-[6px] top-[82px] w-[3px] h-[18px] bg-gradient-to-r from-neutral-400 to-neutral-700 rounded-l-[2px] shadow-sm" />
        <div className="absolute -left-[6px] top-[112px] w-[3px] h-[34px] bg-gradient-to-r from-neutral-400 to-neutral-700 rounded-l-[2px] shadow-sm" />
        <div className="absolute -left-[6px] top-[154px] w-[3px] h-[34px] bg-gradient-to-r from-neutral-400 to-neutral-700 rounded-l-[2px] shadow-sm" />

        {/* Right Side Buttons (Power + Camera Control) */}
        <div className="absolute -right-[6px] top-[110px] w-[3px] h-[48px] bg-gradient-to-l from-neutral-400 to-neutral-700 rounded-r-[2px] shadow-sm" />
        <div className="absolute -right-[5px] top-[182px] w-[2.5px] h-[38px] bg-gradient-to-l from-neutral-500 to-neutral-800 rounded-r-[2px] shadow-inner ring-[0.5px] ring-black/40" />

        {/* Inner Black OLED Bezel */}
        <div className="relative rounded-[44.5px] sm:rounded-[48.5px] p-[4.5px] sm:p-[5px] bg-[#050608] shadow-inner">
          {/* OLED Screen Container (Sleek Narrow Aspect Ratio) */}
          <div className="relative w-full min-h-[505px] sm:min-h-[535px] rounded-[40px] sm:rounded-[43.5px] overflow-hidden bg-[#fafcf9] dark:bg-[#0b101b] flex flex-col justify-between text-slate-900 dark:text-white transition-colors">

            {/* Screen Background Light/Dark Shading */}
            <div className="absolute inset-0 bg-gradient-to-b from-red-50/60 via-white to-red-50/40 dark:from-[#12192b] dark:via-[#0b101b] dark:to-[#090d16] pointer-events-none" />
            <div className="absolute top-[42%] left-1/2 -translate-x-1/2 w-56 h-56 bg-primary/10 dark:bg-primary/15 rounded-full blur-3xl pointer-events-none" />

            {/* Dynamic Island */}
            <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[80px] sm:w-[86px] h-[22px] bg-black rounded-full z-30 flex items-center justify-between px-2.5 shadow-[0_3px_10px_rgba(0,0,0,0.85)] border border-white/10">
              <div className="w-2 h-2 rounded-full bg-[#0a101d]" />
              <div className="relative w-2.5 h-2.5 rounded-full bg-[#090e1a] border border-neutral-800 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-blue-500/75" />
                <div className="absolute top-0.5 right-0.5 w-[1.5px] h-[1.5px] rounded-full bg-white/80" />
              </div>
              <div className="absolute top-0 inset-x-3 h-[1px] bg-white/15 rounded-full pointer-events-none" />
            </div>

            {/* SCREEN CONTENT */}
            <div className="relative z-10 flex flex-col flex-1 pt-2.5 px-3.5 pb-2.5">

              {/* Top iOS Status Bar */}
              <div className="flex items-center justify-between text-slate-900 dark:text-slate-100 px-1.5 pt-0.5 mb-3.5 text-[11px] font-semibold">
                <span className="tracking-tight">9:41</span>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-end gap-[1.5px] h-2.5">
                    <div className="w-[1.5px] h-[3.5px] bg-current rounded-[0.5px]" />
                    <div className="w-[1.5px] h-[5.5px] bg-current rounded-[0.5px]" />
                    <div className="w-[1.5px] h-[7.5px] bg-current rounded-[0.5px]" />
                    <div className="w-[1.5px] h-[9.5px] bg-current rounded-[0.5px]" />
                  </div>
                  <Wifi size={11} strokeWidth={2.5} />
                  <div className="flex items-center gap-[1px]">
                    <div className="w-4 h-2.5 border border-current/80 rounded-[3px] p-[1px] flex items-center">
                      <div className="w-full h-full bg-current rounded-[1px]" />
                    </div>
                    <div className="w-[1px] h-[3px] bg-current/80 rounded-r-[0.5px]" />
                  </div>
                </div>
              </div>

              {/* App Header Bar (Brand Logo + Location Chip) */}
              <div className="flex items-center justify-between pb-2.5">
                <div className="flex items-center">
                  <Image
                    src="/images/bhukkadh_background_removed.png"
                    alt="Bhukkadh"
                    width={120}
                    height={80}
                    className="h-9 sm:h-10 w-auto object-contain dark:hidden"
                    style={{ width: "auto" }}
                    priority
                  />
                  <Image
                    src="/images/Bhukkadh Foodie Mascot Sticker.png"
                    alt="Bhukkadh"
                    width={120}
                    height={80}
                    className="h-9 sm:h-10 w-auto object-contain hidden dark:block"
                    style={{ width: "auto" }}
                    priority
                  />
                </div>

                {/* Location Selector Chip */}
                <div className="flex items-center gap-1 bg-white/95 dark:bg-slate-800/90 shadow-xs border border-slate-200/80 dark:border-white/10 px-2.5 py-1 rounded-full text-slate-700 dark:text-slate-100 text-[10px] font-bold">
                  <MapPin size={10} className="text-primary fill-primary shrink-0" />
                  <span>Raipur</span>
                  <ChevronDown size={10} className="text-slate-400 shrink-0" />
                </div>
              </div>

              {/* Tag Badge */}
              <div className="mt-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-500/15 border border-red-200/70 dark:border-red-500/30 text-[10px] font-bold text-red-700 dark:text-red-300 shadow-xs">
                  <span className="text-[10px]">❤️</span>
                  <span>Food. Delivered. Loved.</span>
                </span>
              </div>

              {/* Hero Main Headline */}
              <div className="mt-2">
                <h3 className="font-poppins font-black text-[17px] sm:text-[19px] leading-[1.12] text-slate-900 dark:text-white tracking-tight">
                  Good Food.<br />
                  Great People.<br />
                  <span className="text-[#D70207] dark:text-[#ff3b40]">One Bhukkadh.</span>
                </h3>
                <p className="mt-1.5 text-[9.5px] sm:text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-[1.35]">
                  Discover your favourite food from top restaurants. Fast delivery, live tracking &amp; exclusive offers.
                </p>
              </div>

              {/* Center Food Showcase with Subtle Delivery Arc & Floating Chip */}
              <div className="relative my-auto py-2 flex items-center justify-center">
                {/* Dotted Delivery Route SVG Curve */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 240 150" fill="none">
                  <path
                    d="M 210,18 C 222,58 188,108 120,115 C 62,120 30,132 18,142"
                    stroke="#D70207"
                    strokeWidth="1.6"
                    strokeDasharray="3.5 3.5"
                    strokeOpacity="0.45"
                  />
                  <circle cx="210" cy="18" r="3" fill="#D70207" />
                  <circle cx="210" cy="18" r="6.5" stroke="#D70207" strokeWidth="1.2" strokeOpacity="0.45" />
                </svg>

                {/* Floating Freshness Chip */}
                <div className="absolute left-1 top-3 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-white/10 shadow-sm text-[9px] font-bold text-slate-700 dark:text-slate-200">
                  <Sparkles size={9} className="text-amber-500" />
                  <span>Hot &amp; Fresh</span>
                </div>

                {/* Center Food Dish */}
                <div className="relative z-10 w-[124px] sm:w-[136px]">
                  <div className="absolute inset-2 bg-red-500/20 dark:bg-red-500/25 rounded-full blur-xl -z-10 translate-y-2" />
                  <Image
                    src="/Steaming Paneer Curry Animation Grid.webp"
                    alt="Delicious Bhukkadh Meal"
                    width={280}
                    height={248}
                    unoptimized
                    className="w-full h-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]"
                    priority
                  />
                </div>
              </div>

              {/* Store Download Buttons (Apple App Store + Google Play) */}
              <div className="space-y-2 pt-1 w-full">
                {/* App Store Button */}
                <a
                  href="https://apps.apple.com/us/app/bhukkadh/id6803089673"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-950 hover:bg-black text-white px-3.5 py-2 rounded-[12px] flex items-center justify-center gap-2.5 shadow-sm transition-all transform active:scale-[0.98] border border-slate-800 dark:border-white/15 group"
                >
                  <svg className="w-[18px] h-[18px] fill-white shrink-0 group-hover:scale-105 transition-transform" viewBox="0 0 384 512">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                  </svg>
                  <div className="text-left leading-none">
                    <div className="text-[7px] uppercase tracking-wider text-neutral-300 font-medium">Download on the</div>
                    <div className="text-[12px] font-bold text-white tracking-tight mt-0.5">App Store</div>
                  </div>
                </a>

                {/* Google Play Store Button */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.bhukkhad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-950 hover:bg-black text-white px-3.5 py-2 rounded-[12px] flex items-center justify-center gap-2.5 shadow-sm transition-all transform active:scale-[0.98] border border-slate-800 dark:border-white/15 group"
                >
                  <svg className="w-[18px] h-[18px] shrink-0 group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a2.372 2.372 0 0 1-.61-.83V2.645c.164-.326.377-.615.609-.831z" fill="#00e5ff" />
                    <path d="M17.208 8.584L13.792 12l3.416 3.416 4.184-2.378c1.189-.675 1.189-1.78 0-2.455l-4.184-2.399z" fill="#ffd300" />
                    <path d="M3.609 1.814l10.183 10.186 3.416-3.416L6.441.745c-.886-.503-1.99-.344-2.832.239l-.001.001-.001.001.002.828z" fill="#00f076" />
                    <path d="M17.208 15.416L13.792 12 3.609 22.186l.002.828c.842.583 1.946.742 2.832.239l10.765-6.107-.001.001.001-.731z" fill="#ff3838" />
                  </svg>
                  <div className="text-left leading-none">
                    <div className="text-[7px] uppercase tracking-wider text-neutral-300 font-medium">GET IT ON</div>
                    <div className="text-[12px] font-bold text-white tracking-tight mt-0.5">Google Play</div>
                  </div>
                </a>
              </div>

              {/* Bottom Value Badges Strip */}
              <div className="mt-2 pt-2 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-[7.5px] sm:text-[8px] font-bold text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-1">
                  <Zap size={9} className="text-primary fill-primary shrink-0" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-1">
                  <ShieldCheck size={9} className="text-primary shrink-0" />
                  <span>Safe &amp; Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <Percent size={8.5} className="text-primary shrink-0" />
                  <span>Best Offers</span>
                </div>
              </div>

              {/* iOS Home Indicator Bar */}
              <div className="w-24 h-[3.5px] bg-slate-300 dark:bg-slate-600/80 rounded-full mx-auto mt-2.5" />

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
