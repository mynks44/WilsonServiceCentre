import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";

const vehicleTypes = ["Sedan", "SUV / Crossover", "Truck", "Van / Minivan"];

const serviceOptions = [
  { name: "15-Point Oil Change", price: 60 },
  { name: "Synthetic Oil Change", price: 79.99 },
  { name: "Tire Rotation & Balancing", price: 65 },
  { name: "Tire Changeover", price: 80 },
  { name: "Flat Tire Repair", price: 30 },
  { name: "Check Engine Diagnostic", price: 120 },
  { name: "AVR Test", price: 50 },
  { name: "Safety Inspection", price: 120 },
  { name: "A/C Recharge", price: 120 },
  { name: "Fluid Flush", price: 120 },
];

const ServiceCalculator = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [vehicle, setVehicle] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const total = serviceOptions
    .filter((s) => selected.includes(s.name))
    .reduce((sum, s) => sum + s.price, 0);

  const suvMultiplier =
    vehicle === "SUV / Crossover" || vehicle === "Truck"
      ? 1.1
      : vehicle === "Van / Minivan"
      ? 1.15
      : 1;

  return (
    <section className="py-24 bg-black border-t border-white/5" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-red-500 font-heading font-bold text-sm tracking-[0.25em] uppercase">
            Estimate
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-4 text-white">
            Service Cost Calculator
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Build a quick estimate for your visit. Final pricing may vary based on
            vehicle condition, parts, and additional labour if required.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-zinc-950 rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl"
        >
          {/* Vehicle Type */}
          <div className="mb-10">
            <label className="text-sm text-gray-300 font-semibold block mb-4 uppercase tracking-wide">
              Vehicle Type
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {vehicleTypes.map((v) => (
                <button
                  key={v}
                  onClick={() => setVehicle(v)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 border ${
                    vehicle === v
                      ? "bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/20"
                      : "border-white/10 text-gray-300 bg-black hover:border-red-500/50 hover:text-white"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="mb-10">
            <label className="text-sm text-gray-300 font-semibold block mb-4 uppercase tracking-wide">
              Select Services
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {serviceOptions.map((s) => (
                <button
                  key={s.name}
                  onClick={() => toggle(s.name)}
                  className={`flex justify-between items-center px-5 py-4 rounded-xl text-sm transition-all duration-300 border text-left ${
                    selected.includes(s.name)
                      ? "bg-red-500/10 border-red-500 text-white"
                      : "border-white/10 bg-black text-gray-300 hover:border-red-500/40 hover:text-white"
                  }`}
                >
                  <span className="pr-4">{s.name}</span>
                  <span
                    className={`font-bold shrink-0 ${
                      selected.includes(s.name) ? "text-red-500" : "text-gray-400"
                    }`}
                  >
                    ${s.price}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Total Box */}
          <div className="rounded-2xl border border-red-500/20 bg-black px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <Calculator className="h-6 w-6 text-red-500" />
                </div>

                <div>
                  <div className="text-white font-semibold text-lg">
                    Estimated Total
                  </div>
                  <div className="text-gray-400 text-sm">
                    Includes selected services and vehicle type adjustment
                  </div>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                  Total Price
                </div>
                <div className="text-3xl sm:text-4xl font-heading font-black text-red-500">
                  ${(total * suvMultiplier).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Optional note */}
          <p className="text-gray-500 text-sm mt-5 leading-relaxed">
            This estimate is for guidance only and may change after inspection.
          </p>

          <Button variant="hero" size="xl" className="w-full mt-8" asChild>
            <a href="#booking">Book These Services</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCalculator;