import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Shield, Wrench, Car, Zap } from "lucide-react";
import heroImg from "@/assets/hero-workshop.jpg";

const trustBadges = [
  { icon: Shield, label: "35+ Years Experience" },
  { icon: Wrench, label: "Certified Class A Mechanics" },
  { icon: Car, label: "All Makes & Models" },
  { icon: Zap, label: "Hybrid Vehicle Specialists" },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Wilson Service Centre professional auto repair workshop"
          className="w-full h-full object-cover"
        />

        {/* Luxury overlay */}
        <div className="absolute inset-0 bg-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Top badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 backdrop-blur-md px-5 py-2 mb-8"
          >
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-red-500 tracking-wide">
              Trusted Auto Repair & Maintenance Experts in Toronto
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-black text-white leading-[1.05] mb-6"
          >
            Premium Auto Repair
            <br />
            <span className="text-red-500">Trusted in Toronto</span>
            <br />
            for Over 35 Years
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg sm:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed"
          >
            Professional diagnostics, maintenance, and repair services for all
            makes and models. Honest pricing, experienced mechanics, and service
            you can rely on.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <Button
              size="xl"
              asChild
              className="bg-red-500 hover:bg-red-600 text-white border-0 shadow-lg shadow-red-500/20 px-8"
            >
              <a href="#booking">Book Service</a>
            </Button>

            <Button
              size="xl"
              asChild
              className="bg-white/5 hover:bg-white/10 text-white border border-white/15 backdrop-blur-md px-8"
            >
              <a href="tel:4167818355" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </Button>
          </motion.div>

          {/* Bottom stats / trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.7 + i * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-5 py-4 hover:border-red-500/30 hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                    <badge.icon className="h-5 w-5 text-red-500" />
                  </div>
                  <span className="text-sm font-medium text-gray-200 leading-snug">
                    {badge.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;