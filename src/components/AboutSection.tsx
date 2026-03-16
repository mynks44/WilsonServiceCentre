import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import mechanicImg from "@/assets/mechanic-work.jpg";

const stats = [
  { value: 35, suffix: "+", label: "Years Experience" },
  { value: 10000, suffix: "+", label: "Vehicles Serviced" },
  { value: 100, suffix: "%", label: "Certified Mechanics" },
  { value: 5000, suffix: "+", label: "Trusted Customers" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-heading font-black text-primary">
        {count.toLocaleString()}{suffix}
      </div>
    </div>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-section-alt" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src={mechanicImg}
                alt="Certified mechanic at Wilson Service Centre"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary rounded-2xl p-6 shadow-red hidden sm:block">
              <div className="text-3xl font-heading font-black text-primary-foreground">35+</div>
              <div className="text-sm text-primary-foreground/80">Years of Trust</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-primary font-heading font-bold text-sm tracking-widest uppercase">About Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-3 mb-6 text-foreground leading-tight">
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We want to be the auto maintenance and repair facility you turn to for all your automotive needs. Our convenient location along Wilson Avenue offers full service, from our gas station to vehicle repairs and maintenance. Our dedicated staff strives to meet all of your service needs.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We want to keep you and your vehicle safe and on the road.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              For over 35 years, Wilson Service Centre has established itself through customer satisfaction as a reputable, competitive, high-quality service centre. Our experienced Class A Mechanics pursue ongoing training to stay ahead of evolving automotive technologies.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <Counter target={stat.value} suffix={stat.suffix} />
                  <div className="text-xs text-muted-foreground mt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
