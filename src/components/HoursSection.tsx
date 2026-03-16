import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, Fuel } from "lucide-react";

const gasHours = [
  { day: "Monday – Friday", time: "6:30am – 7:30pm" },
  { day: "Saturday", time: "7:30am – 4:00pm" },
  { day: "Sunday", time: "Closed" },
];

const garageHours = [
  { day: "Monday – Friday", time: "8:00am – 6:00pm" },
  { day: "Saturday", time: "8:00am – 2:00pm" },
  { day: "Sunday", time: "Closed" },
];

const HoursSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-section-alt" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-heading font-bold text-sm tracking-widest uppercase">Hours</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black mt-3 text-foreground">Service Hours</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {[
            { title: "Gas Station", icon: Fuel, hours: gasHours },
            { title: "Garage Service", icon: Clock, hours: garageHours },
          ].map((block, idx) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border shadow-card"
            >
              <div className="flex items-center gap-3 mb-6">
                <block.icon className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-heading font-bold text-foreground">{block.title}</h3>
              </div>
              <div className="space-y-4">
                {block.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{h.day}</span>
                    <span className={`text-sm font-semibold ${h.time === "Closed" ? "text-primary" : "text-foreground"}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HoursSection;
