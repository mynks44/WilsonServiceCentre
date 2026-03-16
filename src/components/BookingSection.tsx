import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Car, Wrench, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const serviceTypes = [
  "Oil Change", "Tire Service", "Diagnostics", "Fluid Flush",
  "A/C Recharge", "Safety Inspection", "Brake Service", "Other",
];
const vehicleTypes = ["Sedan", "SUV", "Truck", "Van", "Hybrid"];
const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

const BookingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({
    service: "",
    vehicle: "",
    date: "",
    time: "",
    name: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service || !form.vehicle || !form.date || !form.time || !form.name || !form.phone) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitted(true);
    toast.success("Booking request submitted! We'll contact you shortly.");
  };

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-section-alt" ref={ref}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-heading font-black text-foreground mb-4">Booking Submitted!</h2>
            <p className="text-muted-foreground mb-8">We'll confirm your appointment shortly via phone.</p>
            <Button variant="hero" size="lg" onClick={() => setSubmitted(false)}>Book Another Service</Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-section-alt" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-heading font-bold text-sm tracking-widest uppercase">Book Now</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black mt-3 text-foreground">
            Schedule Your Service
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-card rounded-2xl p-8 shadow-card border border-border"
        >
          <div className="grid sm:grid-cols-2 gap-6 mb-6">
            {/* Service */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-primary" /> Service Type
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              >
                <option value="">Select service</option>
                {serviceTypes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Vehicle */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Car className="h-4 w-4 text-primary" /> Vehicle Type
              </label>
              <select
                value={form.vehicle}
                onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              >
                <option value="">Select vehicle</option>
                {vehicleTypes.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" /> Preferred Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              />
            </div>

            {/* Time */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> Time Slot
              </label>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              >
                <option value="">Select time</option>
                {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(416) 555-0000"
                className="w-full h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
              />
            </div>
          </div>

          <Button variant="hero" size="xl" className="w-full" type="submit">
            Submit Booking Request
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
