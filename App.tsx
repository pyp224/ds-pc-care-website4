import React from "react";
import { motion } from "framer-motion";
import { Laptop, ShieldCheck, Clock, Sparkles, Cpu, Wrench, Fan, Thermometer, CheckCircle2, Phone, Mail, MapPin, Facebook, Instagram, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// =====================
// Quick Configuration
// =====================
const SITE = {
  name: "D's PC Cleaning and Maintenance",
  tagline: "Professional PC cleaning and maintenance — faster, cooler, longer-lasting.",
  phone: "0844621623",
  email: "dylanjan247@gmail.com",
  address: "Bloemfontein, South Africa",
  whatsapp: "https://wa.me/27820000000",
  primary: "from-indigo-600 to-blue-600",
  accent: "from-emerald-500 to-teal-500",
};

const container = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Website() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-2xl bg-gradient-to-br ${SITE.primary} shadow-md`}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">{SITE.name}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#why" className="hover:text-indigo-600">Why Us</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact"><Button className="rounded-2xl shadow">Get a Quote</Button></a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${SITE.primary} opacity-10`} />
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 items-center gap-10">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Keep your PC <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">clean</span>,
              <br /> cool, and performing at its best.
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              We specialise in dust removal, thermal paste replacement, cable tidying, malware cleanups and proactive maintenance for home users and small businesses.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#pricing"><Button className="rounded-2xl shadow">View Packages</Button></a>
              <a href="#contact"><Button variant="outline" className="rounded-2xl">Book Now</Button></a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> 90-day workmanship guarantee</div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4"/> Same-day options</div>
            </div>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-white to-slate-100 rounded-[2rem] blur" />
            <Card className="relative rounded-[2rem] shadow-xl border-slate-200">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  <Feature icon={<Fan />} title="Deep Dust Clean" desc="Airflow restored, fans serviced" />
                  <Feature icon={<Thermometer />} title="Thermal Paste" desc="Premium paste application" />
                  <Feature icon={<Wrench />} title="Cable Tidy" desc="Neat, optimal airflow" />
                  <Feature icon={<Cpu />} title="Health Report" desc="Temps, errors, lifespan" />
                  <Feature icon={<ShieldCheck />} title="Malware Sweep" desc="Remove threats & bloat" />
                  <Feature icon={<Clock />} title="Maintenance Plan" desc="Monthly/Quarterly checks" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-16">
        <Header kicker="Services" title="What we do, in detail" subtitle="Pick a once-off service or bundle into a maintenance plan." />
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <ServiceCard icon={<Fan />} title="Deep PC Cleaning" points={["Complete dust removal","Fan & heatsink service","Case filters washed","Non-conductive cleaning"]} />
          <ServiceCard icon={<Thermometer />} title="Thermal Paste Replacement" points={["CPU & GPU (where applicable)","Premium paste included","Temperature baseline test","24h settling check"]} />
          <ServiceCard icon={<ShieldCheck />} title="System Health & Security" points={["SMART & event log scan","Malware & bloatware removal","Startup optimisation","Backup check & advice"]} />
          <ServiceCard icon={<Wrench />} title="Cable Management" points={["Airflow-optimised routing","Velcro ties included","Front-panel tidy","Before/After photos"]} />
          <ServiceCard icon={<Laptop />} title="Laptop Cleaning" points={["Keyboard & vent clean","Thermal service","Battery health report","Ports & hinges check"]} />
          <ServiceCard icon={<Clock />} title="Maintenance Plans" points={["Monthly/Quarterly visits","Priority scheduling","Proactive fixes","Asset records & reports"]} />
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="max-w-6xl mx-auto px-4 py-16">
        <Header kicker="Why choose us" title="Cleaner PCs, happier users" subtitle="Practical extras that make a real difference." />
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Value title="Pro-grade products" desc="We use ESD-safe tools and premium thermal compounds for reliable, long-lasting results."/>
          <Value title="Measured results" desc="We test temps and performance before/after and share an easy-to-read report."/>
          <Value title="On-site or pickup" desc="Flexible service: we visit you, or we collect and return safely."/>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16">
        <Header kicker="Pricing" title="Simple, transparent packages" subtitle="No surprises. All packages include a 90-day workmanship guarantee." />
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <PriceCard name="Basic Clean" price="R300" cta="Book Basic" features={["Desktop or laptop","Dust removal","Fan service","Port clean","Basic health report"]}/>
          <PriceCard name="Deep Clean" price="R550" highlight cta="Book Deep" features={["Everything in Essential","CPU thermal paste","Startup optimisation","Malware sweep","Detailed health report"]}/>
          <PriceCard name="Pro Maintenance" price="R299/mo" cta="Start Plan" features={["Quarterly visit","Priority booking","Asset & temp logs","Remote check-in","Business-friendly billing"]}/>
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">Prices are guide rates; final quote depends on model/condition. Bulk and business rates available.</p>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <Header kicker="Testimonials" title="What customers say" subtitle="Short quotes you can replace with real reviews." />
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Testimonial quote="PC is 15°C cooler under load. Looks brand new inside!" name="Sibongile M."/>
          <Testimonial quote="Professional, on time, and explained everything clearly." name="Kevin R."/>
          <Testimonial quote="Great value. Our office machines run smoother than ever." name="Thandi N."/>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-4 py-16">
        <Header kicker="FAQ" title="Common questions" />
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Faq q="How long does a deep clean take?" a="Typically 60–120 minutes per desktop depending on dust levels and access."/>
          <Faq q="Do you void warranties?" a="No. We follow manufacturer-safe procedures and keep seals intact unless authorised."/>
          <Faq q="What thermal paste do you use?" a="We use high-quality, non-conductive pastes from reputable brands suited to your hardware."/>
          <Faq q="Do you offer on-site service?" a="Yes, in and around Bloemfontein. We also offer pickup and return."/>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative">
        <div className={`absolute inset-0 bg-gradient-to-br ${SITE.accent} opacity-10`} />
        <div className="relative max-w-6xl mx-auto px-4 py-16">
          <Header kicker="Contact" title="Get a fast quote" subtitle="Tell us your PC model and the service you need." />
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <Card className="rounded-2xl shadow">
              <CardContent className="p-6">
                <form className="grid gap-4">
                  <div className="grid gap-2">
                    <label className="text-sm">Name</label>
                    <input type="text" placeholder="Your name" className="w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm">Email</label>
                    <input type="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm">Phone</label>
                    <input type="tel" placeholder="Mobile/WhatsApp" className="w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div className="grid gap-2">
                    <label className="text-sm">What do you need?</label>
                    <textarea rows={4} placeholder="E.g. desktop deep clean + thermal paste" className="w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <a href={`${SITE.whatsapp}?text=Hi%2C%20I%20would%20like%20to%20request%20a%20PC%20service.`} target="_blank" rel="noreferrer">
                    <Button className="rounded-2xl w-full">Send via WhatsApp</Button>
                  </a>
                </form>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow">
              <CardContent className="p-6">
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-center gap-3"><Phone className="w-5 h-5"/> {SITE.phone}</li>
                  <li className="flex items-center gap-3"><Mail className="w-5 h-5"/> {SITE.email}</li>
                  <li className="flex items-center gap-3"><MapPin className="w-5 h-5"/> {SITE.address}</li>
                </ul>
                <div className="flex gap-3 mt-6">
                  <a href={SITE.whatsapp} target="_blank" rel="noreferrer"><Button className="rounded-2xl flex items-center gap-2"><MessageSquare className="w-4 h-4"/> WhatsApp</Button></a>
                  <Button variant="outline" className="rounded-2xl flex items-center gap-2"><Facebook className="w-4 h-4"/> Facebook</Button>
                  <Button variant="outline" className="rounded-2xl flex items-center gap-2"><Instagram className="w-4 h-4"/> Instagram</Button>
                </div>
                <p className="text-xs text-slate-500 mt-4">Business hours: 10:00–16:00</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl bg-gradient-to-br ${SITE.primary} shadow-md`}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">{SITE.name}</span>
          </div>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="text-sm text-slate-500">PC cleaning & maintenance in Bloemfontein.</p>
        </div>
      </footer>
    </div>
  );
}

// ===============
// Reusable Bits
// ===============
function Header({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      {kicker && <div className="text-xs tracking-widest uppercase text-indigo-600 font-semibold">{kicker}</div>}
      <h2 className="text-3xl md:text-4xl font-bold mt-1">{title}</h2>
      {subtitle && <p className="text-slate-600 mt-2">{subtitle}</p>}
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="p-4 rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center gap-2 mb-1">
        <div className="p-2 rounded-xl bg-slate-100"><div className="w-5 h-5">{icon}</div></div>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className="text-xs text-slate-500">{desc}</p>
    </div>
  );
}

function ServiceCard({ icon, title, points }: { icon: React.ReactNode; title: string; points: string[] }) {
  return (
    <Card className="rounded-2xl shadow-sm border-slate-200">
      <CardContent className="p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-100"><div className="w-5 h-5">{icon}</div></div>
          <h3 className="font-semibold text-lg">{title}</h3>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/> {p}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function Value({ title, desc }: { title: string; desc: string }) {
  return (
    <Card className="rounded-2xl shadow-sm border-slate-200">
      <CardContent className="p-6">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-slate-600 mt-2">{desc}</p>
      </CardContent>
    </Card>
  );
}

function PriceCard({ name, price, features, cta, highlight }: { name: string; price: string; features: string[]; cta: string; highlight?: boolean }) {
  return (
    <Card className={`rounded-2xl border ${highlight ? "border-indigo-500 shadow-xl" : "border-slate-200 shadow"}`}>
      <CardContent className="p-6">
        <div className="flex items-baseline justify-between">
          <h3 className="font-semibold text-lg">{name}</h3>
          <div className="text-2xl font-bold">{price}</div>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5"/> {f}</li>
          ))}
        </ul>
        <Button className="w-full mt-6 rounded-2xl">{cta}</Button>
      </CardContent>
    </Card>
  );
}

function Testimonial({ quote, name }: { quote: string; name: string }) {
  return (
    <Card className="rounded-2xl shadow-sm border-slate-200">
      <CardContent className="p-6">
        <p className="italic">“{quote}”</p>
        <p className="mt-3 text-sm text-slate-500">— {name}</p>
      </CardContent>
    </Card>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="p-6 rounded-2xl border border-slate-200 bg-white">
      <h4 className="font-semibold">{q}</h4>
      <p className="text-sm text-slate-600 mt-2">{a}</p>
    </div>
  );
}
