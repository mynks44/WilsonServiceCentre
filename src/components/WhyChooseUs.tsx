import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Truck, Car, Wrench, Zap, Settings, Battery, MapPin, Shield,
} from "lucide-react";

const features = [
  { icon: Truck, title: "Fleet Maintenance", desc: "Reliable service for your entire fleet" },
  { icon: MapPin, title: "Pickup & Delivery", desc: "We pick up and deliver your vehicle" },
  { icon: Car, title: "Rental Vehicle Option", desc: "Stay mobile while we work" },
  { icon: Shield, title: "24-Hour Towing", desc: "Emergency towing when you need it" },
  { icon: Wrench, title: "All Makes & Models", desc: "From economy to luxury vehicles" },
  { icon: Zap, title: "Hybrid Specialists", desc: "Trained in hybrid technology" },
  { icon: Settings, title: "Advanced Diagnostics", desc: "State-of-the-art equipment" },
  { icon: Battery, title: "Electrical Repairs", desc: "Complex electrical systems handled" },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-bold text-sm tracking-widest uppercase">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-3 text-foreground">
            The Wilson Advantage
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group text-center p-8 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
