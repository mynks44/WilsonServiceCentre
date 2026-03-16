import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos P.",
    text: "Good experience overall. They changed my brakes and explained what needed to be done. Price was reasonable.",
    rating: 4,
    date: "March 2010"
  },
  {
    name: "Harper B.",
    text: "The only place our family will take our cars. We've been coming here for years. Service is always quick and the prices are fair compared to other shops nearby.",
    rating: 5,
    date: "June 2023"
  },
  {
    name: "Priya S.",
    text: "The mechanics seem knowledgeable and the repair was done properly, but communication could have been a little better.",
    rating: 3,
    date: "August 2016"
  },
  {
    name: "Kevin L.",
    text: "Brought my car for a tire changeover. Staff were polite and the job was completed quickly.",
    rating: 5,
    date: "October 2021"
  },
  {
    name: "Emma V.",
    text: "Work was done correctly but communication about the timing could have been better.",
    rating: 2,
    date: "May 2014"
  },
  {
    name: "Michael R.",
    text: "Wilson Service Centre has been taking care of my family's vehicles for over 15 years. Honest pricing, excellent work, and they always explain what's needed.",
    rating: 5,
    date: "January 2024"
  },
  {
    name: "Daniel H.",
    text: "Solid repair shop. I've brought my SUV here a few times for maintenance and never had any problems.",
    rating: 4,
    date: "September 2018"
  },
  {
    name: "Andrew T.",
    text: "Good repair work but the shop was quite busy. I had to wait longer than expected for my appointment.",
    rating: 3,
    date: "April 2012"
  },
  {
    name: "Lisa M.",
    text: "Professional and friendly staff. They kept me informed during the repair process and finished earlier than expected.",
    rating: 5,
    date: "July 2022"
  },
  {
    name: "Robert G.",
    text: "They eventually fixed the problem with my car but the wait time was longer than I expected.",
    rating: 2,
    date: "November 2015"
  },
  {
    name: "David K.",
    text: "Best auto repair shop in the area. They diagnosed an issue that two other shops couldn't find. Definitely recommend if you're near Wilson Ave.",
    rating: 5,
    date: "February 2020"
  },
  {
    name: "Mark S.",
    text: "They did a safety inspection for my vehicle. Everything was straightforward and professional.",
    rating: 4,
    date: "December 2017"
  },
  {
    name: "Sarah T.",
    text: "Found them when I had a flat tire emergency. They helped me immediately and got me back on the road. Since then I've returned for regular service.",
    rating: 5,
    date: "March 2019"
  },
  {
    name: "Karen D.",
    text: "Staff were helpful and explained the issues clearly. Pricing was slightly higher than I expected but the work was done well.",
    rating: 4,
    date: "June 2013"
  },
  {
    name: "James W.",
    text: "Very knowledgeable mechanics. My car had an electrical issue that other garages couldn't figure out, but they solved it in one visit.",
    rating: 5,
    date: "October 2022"
  },
  {
    name: "Chris F.",
    text: "Repair was completed but I felt the estimate could have been explained more clearly before the work started.",
    rating: 3,
    date: "January 2011"
  },
  {
    name: "Jason K.",
    text: "My engine light came on and they diagnosed it quickly. Saved me from a much bigger problem.",
    rating: 5,
    date: "August 2024"
  },
  {
    name: "Olivia M.",
    text: "Very reliable auto shop. I've had oil changes and brake service done here multiple times without issues.",
    rating: 5,
    date: "May 2020"
  },
  {
    name: "Nina L.",
    text: "Friendly staff and good service. The wait time was a bit longer than expected but the work was done properly.",
    rating: 4,
    date: "February 2016"
  },
  {
    name: "Alex J.",
    text: "Decent service overall. They fixed the issue but the turnaround took a bit longer than originally quoted.",
    rating: 3,
    date: "September 2014"
  }
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="py-24 bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-red-500 font-heading font-bold text-sm tracking-[0.25em] uppercase">
            Testimonials
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-4 text-white">
            What Our Customers Say
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Trusted by drivers across Toronto for reliable repairs, fair pricing,
            and honest service.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.45 }}
              className="bg-zinc-950 rounded-3xl border border-white/10 shadow-2xl px-8 py-10 sm:px-12 sm:py-14 text-center"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <Quote className="h-8 w-8 text-red-500" />
                </div>
              </div>

              <p className="text-lg sm:text-xl text-gray-200 leading-relaxed italic max-w-3xl mx-auto mb-8">
                “{testimonials[current].text}”
              </p>

              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-red-500 text-red-500"
                  />
                ))}
              </div>

              <div className="text-white font-heading font-bold text-lg">
                {testimonials[current].name}
              </div>

              <div className="text-gray-500 text-sm mt-1">
                Verified Customer
              </div>

                            <div className="text-gray-500 text-sm mt-1">
                {testimonials[current].date}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center gap-5 mt-10">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 bg-zinc-950 text-gray-300 flex items-center justify-center hover:text-red-500 hover:border-red-500 hover:bg-zinc-900 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-red-500 w-8"
                      : "bg-white/20 hover:bg-white/40 w-2.5"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 bg-zinc-950 text-gray-300 flex items-center justify-center hover:text-red-500 hover:border-red-500 hover:bg-zinc-900 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;