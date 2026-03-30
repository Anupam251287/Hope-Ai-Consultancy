import { 
  Bot, 
  Zap, 
  TrendingUp, 
  MessageSquare, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  Clock,
  ShieldCheck,
  Users,
  ChevronDown,
  Menu,
  X,
  Send
} from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Results', href: '#results' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary flex items-center gap-2">
              <Bot className="text-accent" />
              HOPE AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-slate-600 hover:text-primary font-medium transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="gradient-bg text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-indigo-200">
              Free Consultation
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-primary hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center gradient-bg text-white px-6 py-3 rounded-xl font-semibold">
                  Book Free Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl opacity-60 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-100/50 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
            AI Advisory for Small Businesses
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Turn Your Business Into an <br />
            <span className="gradient-text">AI-Powered Growth Machine</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            We help small business owners automate boring tasks, get more customers, and scale faster using simple, affordable AI tools. No technical knowledge required.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#contact" className="w-full sm:w-auto gradient-bg text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:scale-105 transition-transform flex items-center justify-center gap-2">
              Book Free Consultation <ArrowRight size={20} />
            </a>
            <a href="https://wa.me/918847374914" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
              <MessageSquare className="text-green-500" size={20} /> Chat on WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale">
            <div className="flex items-center gap-2 font-semibold text-slate-500">
              <ShieldCheck className="text-indigo-600" /> Trusted by 50+ Small Businesses
            </div>
            <div className="flex items-center gap-2 font-semibold text-slate-500">
              <Zap className="text-indigo-600" /> Setup in Days, Not Months
            </div>
            <div className="flex items-center gap-2 font-semibold text-slate-500">
              <Users className="text-indigo-600" /> Local Support in India
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSolution = () => {
  const painPoints = [
    {
      title: "Wasting time on repetitive tasks",
      desc: "Spending hours on data entry, scheduling, and admin work instead of growing your business.",
      icon: <Clock className="text-red-500" />
    },
    {
      title: "Losing customers to slow response",
      desc: "Missing leads because you can't reply to WhatsApp or emails instantly 24/7.",
      icon: <MessageSquare className="text-red-500" />
    },
    {
      title: "Not using your data effectively",
      desc: "Having customer info but not knowing how to use it to increase sales.",
      icon: <TrendingUp className="text-red-500" />
    }
  ];

  const solutions = [
    {
      title: "Smart Automation",
      desc: "We set up robots to handle your boring work so you can focus on strategy.",
      icon: <Zap className="text-green-500" />
    },
    {
      title: "24/7 AI Chatbots",
      desc: "Never miss a lead again with bots that talk to customers on WhatsApp and your site.",
      icon: <Bot className="text-green-500" />
    },
    {
      title: "AI Marketing",
      desc: "Use AI to find your perfect customers and create content that actually sells.",
      icon: <TrendingUp className="text-green-500" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Is Your Business Stuck in the Past?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Running a small business is hard. AI makes it easier by doing the heavy lifting for you.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-red-600 uppercase tracking-wider">The Problem</h3>
            {painPoints.map((item, i) => (
              <div key={i} className="flex gap-4 p-5 rounded-2xl bg-red-50 border border-red-100">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-green-600 uppercase tracking-wider">The AI Solution</h3>
            {solutions.map((item, i) => (
              <div key={i} className="flex gap-4 p-5 rounded-2xl bg-green-50 border border-green-100">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "AI Automation",
      desc: "Connect your apps and automate workflows. Save 10+ hours every week.",
      outcome: "Save time & reduce errors",
      icon: <Zap className="text-indigo-600" size={32} />
    },
    {
      title: "AI Chatbots",
      desc: "Custom WhatsApp & Website bots that answer FAQs and book appointments.",
      outcome: "3X faster lead response",
      icon: <Bot className="text-indigo-600" size={32} />
    },
    {
      title: "AI Marketing",
      desc: "AI-driven ad targeting and content creation to get more customers for less.",
      outcome: "Higher ROI on ads",
      icon: <TrendingUp className="text-indigo-600" size={32} />
    },
    {
      title: "Custom AI Solutions",
      desc: "Tailored AI strategy designed specifically for your unique business needs.",
      outcome: "Scalable business growth",
      icon: <CheckCircle2 className="text-indigo-600" size={32} />
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How We Help You Grow</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Simple AI services designed for non-technical business owners.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className="mb-6 p-3 bg-indigo-50 w-fit rounded-2xl">{service.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{service.desc}</p>
              <div className="pt-4 border-t border-slate-50">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Outcome:</span>
                <p className="text-slate-900 font-semibold text-sm mt-1">{service.outcome}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      title: "Free Consultation",
      desc: "We talk about your business problems and see where AI can help.",
      icon: <MessageSquare size={24} />
    },
    {
      title: "AI Strategy Plan",
      desc: "We create a simple, step-by-step plan to implement AI in your business.",
      icon: <TrendingUp size={24} />
    },
    {
      title: "Implementation & Growth",
      desc: "We set everything up for you and watch your business scale.",
      icon: <Zap size={24} />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Your 3-Step Path to AI Success</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We make the transition to AI smooth and stress-free.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
          
          <div className="grid lg:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-16 h-16 mx-auto mb-6 gradient-bg text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                <div className="mt-4 text-indigo-600 font-bold text-sm">Step 0{i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => {
  const cases = [
    {
      client: "Local Retail Store",
      impact: "3X More Leads",
      desc: "Implemented a WhatsApp AI bot that answers customer queries instantly, leading to a massive jump in sales.",
      stat: "70% less manual work"
    },
    {
      client: "Service Business",
      impact: "Auto-Booked 50+ Calls",
      desc: "Automated appointment scheduling using AI, removing the need for a full-time receptionist.",
      stat: "Zero missed appointments"
    }
  ];

  return (
    <section id="results" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Results for Real Businesses</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">See how we've helped businesses like yours save time and make more money.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((item, i) => (
            <div key={i} className="bg-slate-800/50 p-8 md:p-12 rounded-3xl border border-slate-700 hover:border-indigo-500 transition-colors">
              <div className="text-accent font-bold mb-2 uppercase tracking-widest text-xs">{item.client}</div>
              <h3 className="text-3xl font-bold mb-4">{item.impact}</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">{item.desc}</p>
              <div className="flex items-center gap-3 text-indigo-400 font-bold">
                <CheckCircle2 size={20} /> {item.stat}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  const reasons = [
    { title: "Affordable", desc: "Pricing designed for small business budgets." },
    { title: "Easy Setup", desc: "We handle all the technical stuff for you." },
    { title: "Local Support", desc: "Based in Chandigarh, India. We're just a call away." },
    { title: "No Tech Skills", desc: "If you can use WhatsApp, you can use our AI." }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Choose HOPE AI?</h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              We don't just give you tools; we give you a growth strategy. Our mission is to make high-end AI technology accessible to every small business in India.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="text-indigo-600 shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square gradient-bg rounded-3xl overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://picsum.photos/seed/consultancy/800/800" 
                alt="AI Consultancy" 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[240px] -rotate-3">
              <p className="text-slate-900 font-bold italic mb-2">"HOPE AI changed how we handle leads. It's like having a 24/7 sales team."</p>
              <p className="text-slate-500 text-xs font-bold">— Rajesh, Local Business Owner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Custom",
      desc: "Perfect for small shops & local services.",
      features: ["1 AI Chatbot", "Basic Automation", "WhatsApp Integration", "Email Support"],
      highlight: false
    },
    {
      name: "Growth",
      price: "Custom",
      desc: "Best for growing startups & agencies.",
      features: ["3 AI Chatbots", "Advanced Workflows", "Lead Gen System", "Priority Support", "AI Marketing Setup"],
      highlight: true
    },
    {
      name: "Advanced",
      price: "Custom",
      desc: "Full AI transformation for your business.",
      features: ["Unlimited Bots", "Custom AI Models", "Full Business Analytics", "Dedicated Manager", "Weekly Strategy Calls"],
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, Value-Based Pricing</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We focus on the value we bring to your business, not just the hours we work.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`p-8 rounded-3xl border transition-all ${plan.highlight ? 'bg-white border-indigo-500 shadow-xl scale-105 relative z-10' : 'bg-white border-slate-100 shadow-sm hover:shadow-md'}`}
            >
              {plan.highlight && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 gradient-bg text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <div className="text-3xl font-extrabold text-indigo-600 mb-4">{plan.price}</div>
              <p className="text-slate-500 text-sm mb-8">{plan.desc}</p>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-600 text-sm">
                    <CheckCircle2 className="text-green-500" size={18} /> {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`block w-full text-center py-4 rounded-xl font-bold transition-all ${plan.highlight ? 'gradient-bg text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                Get Started
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-block p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
            <p className="text-indigo-900 font-bold">Not sure which one to pick? <a href="#contact" className="underline decoration-2 underline-offset-4">Book a Free 15-min Call</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-16 lg:p-20 text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">Ready to Grow with AI?</h2>
              <p className="text-slate-400 mb-10 text-lg">
                Get your free custom AI strategy plan today. Limited free consultations available this month.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">Call Us</p>
                    <p className="font-bold">+91 8847374914</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">Email Us</p>
                    <p className="font-bold">joshianupam32@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">Location</p>
                    <p className="font-bold">Chandigarh, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-16">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Request Received!</h3>
                  <p className="text-slate-600">We'll get back to you within 24 hours to schedule your free call.</p>
                  <button onClick={() => setSubmitted(false)} className="text-indigo-600 font-bold hover:underline">Send another message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Name</label>
                      <input required type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone</label>
                      <input required type="tel" placeholder="Your Phone Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Business Type</label>
                    <input required type="text" placeholder="e.g. Retail, Agency, Local Service" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">What problem do you want to solve?</label>
                    <textarea required rows={4} placeholder="Tell us what's holding you back..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full gradient-bg text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                    Get My Free AI Plan <Send size={20} />
                  </button>
                  <p className="text-center text-slate-400 text-xs">No technical knowledge required. Setup in days, not months.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "What is AI for business?",
      a: "AI (Artificial Intelligence) is like having a super-smart digital assistant that can handle repetitive tasks, answer customer questions, and help you make better decisions automatically."
    },
    {
      q: "Is it expensive for small businesses?",
      a: "Not at all. We focus on affordable, high-impact tools that pay for themselves by saving you time and bringing in more customers."
    },
    {
      q: "How long does it take to see results?",
      a: "Most of our automations and bots can be set up in 3-7 days. You'll start seeing time savings and better lead response almost immediately."
    },
    {
      q: "Do I need to be tech-savvy?",
      a: "Zero tech skills needed. We handle all the setup and maintenance. If you can use a smartphone, you can use our AI solutions."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Got questions? We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                <ChevronDown className={`text-slate-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-2xl font-bold flex items-center gap-2">
              <Bot className="text-accent" />
              HOPE AI
            </span>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering small businesses in India with simple, powerful AI solutions. Automate, scale, and grow without the technical headache.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#how-it-works" className="hover:text-accent transition-colors">How it Works</a></li>
              <li><a href="#results" className="hover:text-accent transition-colors">Case Studies</a></li>
              <li><a href="#pricing" className="hover:text-accent transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-3"><Phone size={16} /> +91 8847374914</li>
              <li className="flex items-center gap-3"><Mail size={16} /> joshianupam32@gmail.com</li>
              <li className="flex items-center gap-3"><MapPin size={16} /> Chandigarh, India</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Get AI tips for your business.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full outline-none focus:ring-2 focus:ring-indigo-500" />
              <button className="gradient-bg p-2 rounded-lg"><Send size={18} /></button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} HOPE AI Consultancy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/918847374914" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors"
      >
        <MessageSquare size={28} />
      </motion.a>
      <motion.a 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="tel:+918847374914" 
        className="w-14 h-14 gradient-bg text-white rounded-full flex items-center justify-center shadow-2xl"
      >
        <Phone size={24} />
      </motion.a>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Services />
        <HowItWorks />
        <CaseStudies />
        <TrustSection />
        <Pricing />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
