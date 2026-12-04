"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChefHat, MapPin, Zap, ShieldCheck, Star, BadgePercent,
  Navigation, Clock, Bike, Store, ArrowRight, Heart, ShoppingBag, Compass, Sparkles, Tag, Timer,
  Info, Download, Users, FileText, MessageCircle, Utensils, TrendingUp, Newspaper, Briefcase, CheckCircle2, User, Wallet,
  BarChart, Banknote, Flame
} from "lucide-react";
import AppPhoneMockup from "@/components/ui/AppPhoneMockup";

export default function LandingPage() {
  return (
    <main className="w-full overflow-x-clip flex-1">
      {/* --- HERO SECTION --- */}
      <section className="relative w-full mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 min-h-auto lg:min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 items-center gap-8 sm:gap-10 lg:gap-12 pt-20 sm:pt-24 md:pt-28 pb-10 lg:pt-40 lg:pb-20 z-10">

        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/4 left-[5%] w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-primary/[0.03] blur-[100px] md:blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-[20%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-secondary/[0.04] blur-[80px] md:blur-[100px] rounded-full" />
        </div>

        {/* TOP TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full mt-2 md:mt-6 lg:mt-0 flex flex-col items-start text-left z-20 order-1 lg:col-start-1 lg:row-start-1 lg:self-end pt-2 sm:pt-4 lg:pt-0"
        >
          {/* Badge */}
          <div className="inline-flex self-start items-center justify-center gap-2 bg-white dark:bg-slate-800/90 border border-primary text-slate-800 dark:text-slate-100 px-4 py-2 rounded-[16px] mb-4 sm:mb-6 md:mb-8 lg:shadow-sm font-bold text-sm">
            Food. Delivered. Loved.
            <Heart size={14} strokeWidth={2.5} className="text-primary" />
          </div>

          {/* Headline */}
          <h1 className="font-poppins font-black text-[28px] sm:text-[36px] md:text-[46px] lg:text-[64px] xl:text-[72px] leading-[1.1] mb-4 sm:mb-6 text-slate-900 dark:text-white tracking-tight">
            Your next favorite meal is just a <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">tap away.</span>
          </h1>

          {/* Paragraph */}
          <p className="text-[14px] md:text-[16px] lg:text-[18px] text-slate-500 dark:text-slate-400 mb-0 lg:mb-10 max-w-[580px] leading-relaxed font-medium">
            Discover nearby restaurants, track every order live, and enjoy fresh food delivered in minutes.
          </p>
        </motion.div>

        {/* BOTTOM TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="w-full flex flex-col items-start text-left z-20 order-3 lg:col-start-1 lg:row-start-2 lg:self-start mt-2 sm:mt-4 lg:mt-0"
        >
          {/* Perks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 md:gap-5 lg:gap-5 mb-8 md:mb-12 w-full mt-0">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex flex-row md:flex-col lg:flex-row xl:flex-col items-center md:items-start lg:items-start text-left gap-4 bg-white/60 dark:bg-slate-800/60 lg:bg-white/70 dark:lg:bg-slate-800/80 backdrop-blur-xl border border-slate-100 dark:border-slate-700/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none rounded-[20px] lg:rounded-[24px] p-4 sm:p-5 lg:p-6 hover:shadow-[0_0_25px_rgba(215,2,7,0.15)] hover:border-primary/30 transition-all duration-300 h-full cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 lg:bg-gradient-to-br lg:from-primary lg:to-accent flex items-center justify-center text-primary lg:text-white lg:shadow-md lg:shadow-primary/20 shrink-0">
                <ShoppingBag size={20} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col items-start">
                <p className="font-bold text-slate-900 dark:text-white text-[14px] md:text-[15px] lg:text-[16px] mb-0.5 md:mb-1">Wide Choices</p>
                <p className="text-slate-500 dark:text-slate-400 text-[12px] md:text-[13px] leading-snug font-medium">From local eats to<br className="hidden md:block lg:hidden xl:block" /> top restaurants</p>
              </div>
            </motion.div>
            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex flex-row md:flex-col lg:flex-row xl:flex-col items-center md:items-start lg:items-start text-left gap-4 bg-white/60 dark:bg-slate-800/60 lg:bg-white/70 dark:lg:bg-slate-800/80 backdrop-blur-xl border border-slate-100 dark:border-slate-700/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none rounded-[20px] lg:rounded-[24px] p-4 sm:p-5 lg:p-6 hover:shadow-[0_0_25px_rgba(215,2,7,0.15)] hover:border-primary/30 transition-all duration-300 h-full cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 lg:bg-gradient-to-br lg:from-primary lg:to-accent flex items-center justify-center text-primary lg:text-white lg:shadow-md lg:shadow-primary/20 shrink-0">
                <Zap size={20} strokeWidth={2.5} className="lg:fill-white" />
              </div>
              <div className="flex flex-col items-start">
                <p className="font-bold text-slate-900 dark:text-white text-[14px] md:text-[15px] lg:text-[16px] mb-0.5 md:mb-1">Super Fast</p>
                <p className="text-slate-500 dark:text-slate-400 text-[12px] md:text-[13px] leading-snug font-medium">Quick delivery,<br className="hidden md:block lg:hidden xl:block" /> always on time</p>
              </div>
            </motion.div>
            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex flex-row md:flex-col lg:flex-row xl:flex-col items-center md:items-start lg:items-start text-left gap-4 bg-white/60 dark:bg-slate-800/60 lg:bg-white/70 dark:lg:bg-slate-800/80 backdrop-blur-xl border border-slate-100 dark:border-slate-700/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-none rounded-[20px] lg:rounded-[24px] p-4 sm:p-5 lg:p-6 hover:shadow-[0_0_25px_rgba(215,2,7,0.15)] hover:border-primary/30 transition-all duration-300 h-full cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 lg:bg-gradient-to-br lg:from-primary lg:to-accent flex items-center justify-center text-primary lg:text-white lg:shadow-md lg:shadow-primary/20 shrink-0">
                <ShieldCheck size={20} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col items-start">
                <p className="font-bold text-slate-900 dark:text-white text-[14px] md:text-[15px] lg:text-[16px] mb-0.5 md:mb-1">Safe & Secure</p>
                <p className="text-slate-500 dark:text-slate-400 text-[12px] md:text-[13px] leading-snug font-medium">Your safety and<br className="hidden md:block lg:hidden xl:block" /> trust come first</p>
              </div>
            </motion.div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4 w-full sm:w-auto">
            <Link href="/order" className="w-full sm:w-auto">
              <Button suppressHydrationWarning className="group h-[48px] md:h-[56px] px-6 md:px-8 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-[14px] md:text-[16px] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 md:gap-3 w-full sm:w-auto shadow-sm tracking-wide border-none">
                ORDER FOOD
                <Utensils size={18} strokeWidth={2.5} className="text-white group-hover:scale-110 transition-transform" />
              </Button>
            </Link>
            <Link href="/restaurants" className="w-full sm:w-auto">
              <Button suppressHydrationWarning className="group h-[48px] md:h-[56px] px-6 md:px-8 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-[14px] md:text-[16px] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 md:gap-3 w-full sm:w-auto shadow-sm tracking-wide border-none">
                Explore Restaurants
                <Compass size={18} strokeWidth={2.5} className="text-white group-hover:rotate-45 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* RIGHT SIDE (Illustration Composition - SPLIT ON MOBILE/TAB, COMPOSITE ON DESKTOP) */}
        <div className="flex w-full relative items-center justify-center my-0 lg:my-0 order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:order-none z-20">

          {/* Subtle Background Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[380px] lg:w-[450px] h-[220px] sm:h-[380px] lg:h-[450px] bg-primary/10 blur-[40px] sm:blur-[60px] lg:blur-[80px] rounded-full z-0 pointer-events-none" />

          {/* MOBILE & TABLET VIEW: SHIFTED TO LEFT EDGE */}
          <div className="flex lg:hidden flex-1 relative w-full max-w-[480px] sm:max-w-[620px] md:max-w-[700px] mx-auto h-[350px] sm:h-[460px] md:h-[520px] items-center justify-center">
            <div className="relative w-full h-full z-10 flex items-center justify-center">

              {/* Ground Shadow */}
              <div className="absolute bottom-[4%] left-[2%] w-[96%] h-[16px] sm:h-[20px] bg-black/20 blur-md sm:blur-lg rounded-[100%] pointer-events-none z-10" />

              {/* The Phone (mobile.png) - Shifted further to Left Side */}
              <div className="absolute z-30 bottom-[-10%] sm:bottom-[-12%] left-[-8%] sm:left-[-5%] md:left-[-3%] w-[52%] sm:w-[48%] md:w-[46%] aspect-[1/2]">
                <Image
                  src="/images/mobile.png"
                  alt="Bhukkadh App"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-contain drop-shadow-[0_20px_35px_rgba(215,2,7,0.22)]"
                />
              </div>

              {/* The Bowl (Steaming Paneer Curry Animation Grid.webp) - Positioned in between Mobile and Scooty (Shifted further right) */}
              <div className="absolute z-40 top-[10%] sm:top-[8%] md:top-[6%] left-[38%] sm:left-[40%] md:left-[42%] w-[28%] sm:w-[26%] aspect-square">
                <div className="w-full h-full relative">
                  <Image
                    src="/Steaming Paneer Curry Animation Grid.webp"
                    alt="Delicious Food Bowl"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 30vw, 20vw"
                    className="object-contain drop-shadow-[0_16px_25px_rgba(0,0,0,0.28)]"
                  />
                </div>
              </div>

              {/* The Master (order_food.png) - Scaled Scale */}
              <div className="absolute z-20 bottom-[4%] left-[28%] sm:left-[30%] md:left-[32%] w-[90%] sm:w-[88%] md:w-[86%] aspect-[4/3]">
                <div className="w-full h-full relative">
                  <Image
                    src="/images/order_food.png"
                    alt="Bhukkadh Delivery Master"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 80vw, 0vw"
                    className="object-contain drop-shadow-xl"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* DESKTOP VIEW: CLEAN GROUNDED GROUPED COMPOSITION */}
          <div className="hidden lg:flex flex-1 relative w-full h-[750px] items-center justify-center">
            <div className="relative w-full h-full max-w-[720px] z-10 flex items-center justify-center">

              {/* Soft Ground Contact Shadows */}
              <div className="absolute bottom-[2%] left-[8%] w-[92%] h-[18px] bg-black/20 blur-xl rounded-[100%] pointer-events-none z-10" />
              <div className="absolute bottom-[2.5%] left-[15%] w-[65%] h-[10px] bg-black/30 blur-md rounded-[100%] pointer-events-none z-10" />

              {/* The Phone (mobile.png) - Clean & Static */}
              <div className="absolute z-30 bottom-[-15%] xl:bottom-[-16%] left-[2%] xl:left-[1%] w-[58%] aspect-[1/2]">
                <Image
                  src="/images/mobile.png"
                  alt="Bhukkadh App"
                  fill
                  priority
                  unoptimized
                  sizes="50vw"
                  className="object-contain drop-shadow-[0_30px_45px_rgba(215,2,7,0.25)]"
                />
              </div>

              {/* The Bowl (Steaming Paneer Curry Animation Grid.webp) - Floating Close to 'tap away' Text */}
              <div className="absolute z-40 top-[16%] xl:top-[14%] left-[-18%] xl:left-[-20%] w-[32%] xl:w-[30%] aspect-square">
                <div className="w-full h-full relative">
                  <Image
                    src="/Steaming Paneer Curry Animation Grid.webp"
                    alt="Delicious Food Bowl"
                    fill
                    unoptimized
                    sizes="30vw"
                    className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]"
                  />
                </div>
              </div>

              {/* The Master (order_food.png) - Scaled Up Prominently & Shifted Right */}
              <div className="absolute z-20 bottom-[4%] left-[32%] xl:left-[34%] w-[92%] xl:w-[94%] aspect-[4/3]">
                <div className="w-full h-full relative">
                  <Image
                    src="/images/order_food.png"
                    alt="Bhukkadh Delivery Master"
                    fill
                    priority
                    unoptimized
                    sizes="55vw"
                    className="object-contain drop-shadow-xl"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --- PLATFORM NOTICE SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-2 pb-8 lg:py-8 relative z-20"
      >
        <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/30 rounded-[24px] p-6 lg:p-8 flex flex-col md:flex-row items-start gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <Info size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="font-poppins font-bold text-[18px] md:text-xl text-slate-800 dark:text-white mb-2">Ordering Happens in the Mobile App</h2>
            <p className="text-slate-500 dark:text-slate-300 font-medium leading-relaxed text-[14px] md:text-[15px] lg:text-[16px] text-left">
              Bhukkadh's website is designed to introduce our platform, build trust, and help customers, restaurants, and delivery partners connect with us. All food ordering takes place exclusively through the Bhukkadh mobile application.
            </p>
          </div>
        </div>
      </motion.section>

      {/* --- WHY BHUKKADH SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 relative z-20"
      >
        <div className="text-center mb-12">
          <h2 className="font-poppins font-extrabold text-3xl md:text-4xl text-slate-800 dark:text-white mb-4 tracking-tight">
            Why Bhukkadh?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">
            Bhukkadh is the official digital front door of our platform. It isn't a place to order food on the web. Instead, it helps customers discover the app, restaurants join the platform, and masters start earning.
          </p>
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.4 } }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Download size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Drive App Installs</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Every section of the website encourages users to download the Bhukkadh mobile app.</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Store size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Recruit Restaurants</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Restaurant owners can quickly register and get onboarded with Bhukkadh.</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Bike size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Recruit Masters</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Delivery partners can explore flexible earning opportunities and register easily.</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Users size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Build Trust</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Learn about our mission, platform, achievements, and growing community.</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <FileText size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Compliance</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Access FSSAI information, refund policy, grievance redressal, and legal resources.</p>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="bg-white dark:bg-slate-800/90 rounded-[24px] p-6 lg:p-8 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-[16px] bg-primary/10 flex items-center justify-center text-primary mb-6">
              <MessageCircle size={24} strokeWidth={2.5} />
            </div>
            <h3 className="font-poppins font-bold text-[17px] md:text-xl text-slate-800 dark:text-white mb-2 md:mb-3">Customer Support</h3>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] md:text-[14px] font-medium text-left leading-relaxed">Reach us anytime through Contact, Email, or WhatsApp support.</p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* --- BUILT FOR EVERYONE SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 relative z-20"
      >
        <div className="text-center mb-12">
          <h2 className="font-poppins font-extrabold text-3xl md:text-4xl text-slate-800 dark:text-white mb-4 tracking-tight">
            Built for Everyone
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">
            Bhukkadh serves different audiences with dedicated experiences designed for their needs.
          </p>
        </div>

        {/* Photo Cards Grid */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {/* Customer Card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            whileHover={{ y: -8 }}
            className="relative w-full h-[420px] rounded-[28px] bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/60 overflow-hidden pt-8 px-7 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
          >
            {/* Content Container */}
            <div className="relative z-10 w-full flex flex-col h-full">
              <div className="flex items-center gap-2.5 mb-3 min-h-[48px]">
                <Image
                  src="/images/Bhukkadh Foodie Mascot Sticker.png"
                  alt="Bhukkadh"
                  width={54}
                  height={36}
                  className="h-9 w-auto object-contain shrink-0"
                  style={{ width: "auto" }}
                  unoptimized
                />
                <span className="text-primary font-semibold text-[13px]">For Customers</span>
              </div>

              <h3 className="font-poppins text-[32px] font-black text-slate-900 dark:text-white mb-3 tracking-tight leading-[1.1] max-w-[200px]">
                Crave it.<br />Get it.
              </h3>

              <p className="font-medium text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-[220px] lg:max-w-[180px] xl:max-w-[220px] text-left">
                Discover top restaurants, exciting offers, and get your favorite food delivered to your doorstep.
              </p>

              <Link
                href="/order"
                aria-label="Order Food"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-md hover:bg-primary/90 group-hover:bg-primary/90 transition-colors mt-auto mb-2 relative z-20 cursor-pointer"
              >
                <ArrowRight size={18} strokeWidth={2.5} className="group-hover:-rotate-45 transition-transform duration-300" />
              </Link>
            </div>

            {/* Image */}
            <div className="absolute bottom-0 right-0 w-[45%] md:w-[40%] lg:w-[45%] xl:w-[55%] h-[50%] lg:h-[50%] xl:h-[60%] z-[5] flex items-end justify-end pointer-events-none">
              <Image src="/images/customer.png" alt="Customer" width={300} height={300} className="w-full h-full object-contain object-bottom origin-bottom-right group-hover:scale-[1.03] transition-transform duration-300" unoptimized />
            </div>
          </motion.div>

          {/* Restaurant Card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            whileHover={{ y: -8 }}
            className="relative w-full h-[420px] rounded-[28px] bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/60 overflow-hidden pt-8 px-7 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
          >
            {/* Content Container */}
            <div className="relative z-10 w-full flex flex-col h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-12 h-12 overflow-hidden flex items-center justify-center shrink-0">
                  <Image
                    src="/images/onstay (4) (1).png"
                    alt="Bhukkadh Partner"
                    width={96}
                    height={96}
                    className="w-full h-full object-contain scale-[1.85]"
                    unoptimized
                  />
                </div>
                <span className="text-primary font-semibold text-[13px]">For Partners</span>
              </div>

              <h3 className="font-poppins text-[32px] font-black text-slate-900 dark:text-white mb-3 tracking-tight leading-[1.1] max-w-[200px]">
                Grow with<br />Bhukkadh Partner.
              </h3>

              <p className="font-medium text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-[220px] lg:max-w-[180px] xl:max-w-[220px] text-left">
                Expand your reach, increase orders, and grow your business with our powerful tools.
              </p>

              <Link
                href="/partner"
                aria-label="Partner with Us"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-md hover:bg-primary/90 group-hover:bg-primary/90 transition-colors mt-auto mb-2 relative z-20 cursor-pointer"
              >
                <ArrowRight size={18} strokeWidth={2.5} className="group-hover:-rotate-45 transition-transform duration-300" />
              </Link>
            </div>

            {/* Image */}
            <div className="absolute bottom-0 right-0 w-[45%] md:w-[40%] lg:w-[45%] xl:w-[55%] h-[50%] lg:h-[50%] xl:h-[60%] z-[5] flex items-end justify-end pointer-events-none">
              <Image src="/images/restraunt.png" alt="Restaurant" width={300} height={300} className="w-full h-full object-contain object-bottom origin-bottom-right group-hover:scale-[1.03] transition-transform duration-300" unoptimized />
            </div>
          </motion.div>

          {/* Master Card */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            whileHover={{ y: -8 }}
            className="relative w-full h-[420px] rounded-[28px] bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/60 overflow-hidden pt-8 px-7 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
          >
            {/* Content Container */}
            <div className="relative z-10 w-full flex flex-col h-full">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-12 h-12 overflow-hidden flex items-center justify-center shrink-0">
                  <Image
                    src="/images/onstay (3) (1).png"
                    alt="Bhukkadh Master"
                    width={96}
                    height={96}
                    className="w-full h-full object-contain scale-[1.85]"
                    unoptimized
                  />
                </div>
                <span className="text-primary font-semibold text-[13px]">For Masters</span>
              </div>

              <h3 className="font-poppins text-[24px] lg:text-[26px] xl:text-[30px] font-black text-slate-900 dark:text-white mb-3 tracking-tight leading-[1.15] relative z-20">
                Ride, Deliver,<br />
                Earn with<br />
                Bhukkadh Master.
              </h3>

              <p className="font-medium text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-[190px] lg:max-w-[150px] xl:max-w-[180px] text-left relative z-20">
                Flexible hours, great earnings, and the freedom to be your own boss with Bhukkadh.
              </p>

              <Link
                href="/rider"
                aria-label="Ride with Us"
                className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-md hover:bg-primary/90 group-hover:bg-primary/90 transition-colors mt-auto mb-2 relative z-20 cursor-pointer"
              >
                <ArrowRight size={18} strokeWidth={2.5} className="group-hover:-rotate-45 transition-transform duration-300" />
              </Link>
            </div>

            {/* Image */}
            <div className="absolute bottom-0 -right-2 md:right-0 w-[60%] md:w-[55%] lg:w-[60%] xl:w-[65%] h-[55%] lg:h-[55%] xl:h-[60%] z-[5] flex items-end justify-end pointer-events-none">
              <Image src="/images/rider.png" alt="Master" width={300} height={300} className="w-full h-full object-contain object-bottom origin-bottom-right group-hover:scale-[1.03] transition-transform duration-300" unoptimized />
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* --- WHAT YOU CAN DO COMPACT SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 relative z-20"
      >
        <div className="text-center mb-12">
          <h2 className="font-poppins font-extrabold text-3xl md:text-4xl text-slate-800 dark:text-white mb-4 tracking-tight">
            What You Can Do on Bhukkadh
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Download the mobile app</span>
          </div>
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Become a restaurant partner</span>
          </div>
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Become a delivery partner</span>
          </div>
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Explore Bhukkadh's mission</span>
          </div>
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Contact customer support</span>
          </div>
          <div className="bg-white dark:bg-slate-800/90 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md hover:border-primary/20 transition-all flex items-center gap-4">
            <CheckCircle2 size={24} strokeWidth={2.5} className="text-primary shrink-0" />
            <span className="font-poppins font-bold text-[13px] md:text-[15px] text-slate-800 dark:text-slate-100 text-left">Read policies and legal info</span>
          </div>
        </div>
      </motion.section>

      {/* --- DOWNLOAD APP SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 md:py-16 lg:py-24 relative z-20"
      >
        <div className="bg-white dark:bg-slate-800/90 rounded-[32px] lg:rounded-[40px] border border-slate-100 dark:border-slate-700/60 p-6 sm:p-8 md:p-10 lg:p-16 relative flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12 lg:gap-16 shadow-2xl shadow-primary/5 overflow-hidden">

          {/* Subtle Gradient Background */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary/[0.03] to-transparent pointer-events-none" />

          {/* Left: Content */}
          <div className="relative z-10 flex-1 max-w-xl">
            <h2 className="font-poppins font-extrabold text-[32px] md:text-4xl lg:text-5xl mb-4 md:mb-8 text-slate-800 dark:text-white tracking-tight leading-[1.1]">
              Get the <span className="text-primary">Bhukkadh</span> App
            </h2>
            <p className="text-[14px] md:text-[16px] lg:text-lg text-slate-500 dark:text-slate-400 mb-8 md:mb-10 font-medium">
              Unlock exclusive offers, real-time tracking, and lightning-fast checkout. Your next meal is just a tap away.
            </p>

            <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="bg-primary/10 p-2 md:p-2.5 rounded-[10px] md:rounded-[12px] text-primary"><Navigation size={18} strokeWidth={2.5} className="md:w-5 md:h-5" /></div>
                <span className="text-slate-700 dark:text-slate-200 font-bold text-[14px] md:text-[16px] lg:text-lg">Live Order Tracking</span>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="bg-primary/10 p-2 md:p-2.5 rounded-[10px] md:rounded-[12px] text-primary"><BadgePercent size={18} strokeWidth={2.5} className="md:w-5 md:h-5" /></div>
                <span className="text-slate-700 dark:text-slate-200 font-bold text-[14px] md:text-[16px] lg:text-lg">Exclusive App-Only Offers</span>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="bg-primary/10 p-2 md:p-2.5 rounded-[10px] md:rounded-[12px] text-primary"><Zap size={18} strokeWidth={2.5} className="fill-primary/20 md:w-5 md:h-5" /></div>
                <span className="text-slate-700 dark:text-slate-200 font-bold text-[14px] md:text-[16px] lg:text-lg">Lightning Fast Checkout</span>
              </div>
            </div>

            {/* App Store & Play Store Download Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://apps.apple.com/us/app/bhukkadh/id6803089673"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-[1.03] active:scale-[0.97] inline-block shadow-sm rounded-xl overflow-hidden"
              >
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                  width={132}
                  height={44}
                  className="h-10 sm:h-11 w-auto"
                />
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.bhukkhad"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform hover:scale-[1.03] active:scale-[0.97] inline-block shadow-sm rounded-xl overflow-hidden"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  width={148}
                  height={44}
                  className="h-10 sm:h-11 w-auto"
                />
              </a>
            </div>
          </div>

          {/* Center: QR Code */}
          <div className="relative z-10 hidden xl:flex flex-col items-center gap-4">
            <div className="bg-white dark:bg-slate-700 p-4 rounded-[24px] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-600 relative group">
              <QRCodeSVG
                value="https://play.google.com/store/apps/details?id=com.bhukkhad"
                size={120}
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary w-10 h-10 rounded-[12px] flex items-center justify-center text-white font-extrabold text-sm shadow-md">B</div>
              </div>
            </div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 text-center tracking-wide">Scan to download</p>
          </div>

          {/* Right: App Mockup */}
          <div className="relative z-10 flex justify-center lg:justify-end flex-1">
            <div className="w-full max-w-[235px] sm:max-w-[248px] lg:max-w-[260px]">
              <AppPhoneMockup />
            </div>
          </div>

        </div>
      </motion.section>

    </main>
  );
}
