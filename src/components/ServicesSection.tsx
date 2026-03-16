import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  CircleDot, Droplets, Wrench, Shield, Gauge, Thermometer,
} from "lucide-react";

const services = [
  {
    icon: CircleDot,
    title: "Tire Services",
    items: [
      "Flat Tire Repair — $30",
      "Tire Storage",
      "Tire Rotation & Balancing — $65",
      "Summer / Winter Changeover — $80",
    ],
  },
  {
    icon: Droplets,
    title: "Preventative Maintenance",
    items: [
      "15-Point Oil Change — $60",
      "Synthetic Oil Change — from $79.99",
    ],
  },
  {
    icon: Gauge,
    title: "Diagnostics",
    items: [
      "AVR Test (battery/alternator/starter) — $50",
      "Check Engine Light Diagnostic — $120",
    ],
  },
  {
    icon: Droplets,
    title: "Fluid Flush Services",
    items: [
      "Brake Fluid Flush",
      "Coolant Flush",
      "Transmission Fluid Flush",
      "Power Steering / Differentials",
      "Starting from $120",
    ],
  },
  {
    icon: Thermometer,
    title: "Repair Services",
    items: [
      "A/C Recharge — $120",
      "Diagnosis & Evaluation — from $120/hr",
    ],
  },
  {
    icon: Shield,
    title: "Safety Inspection",
    items: [
      "Safety Standard Inspection — $120",
    ],
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-bold text-sm tracking-widest uppercase">Our Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-3 text-foreground">
            Professional Auto Services
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive automotive care for all makes and models, from routine maintenance to complex repairs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">{service.title}</h3>
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <Wrench className="h-3 w-3 text-primary mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
