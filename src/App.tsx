import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Zap,
  ChevronRight,
  Star,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  ArrowRight,
  Menu,
  X,
  FileText,
  TrendingUp,
  Wrench,
  Battery,
  Home,
  Briefcase,
  ArrowLeftRight,
  Award,
  ShieldCheck,
  Check,
  AlertTriangle,
  Leaf,
  MessageSquare,
  Send
} from 'lucide-react';

import heroSolarPanels from './assets/images/hero_solar_panels_1781181448662.jpg';
import powerGridBurden from './assets/images/power_grid_burden_1781181463504.jpg';
import solarTechnicianWork from './assets/images/solar_technician_work_1781181477493.jpg';

import { servicesData, valuePillarsData, projectShowcasesData, testimonialsData } from './data';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Hero Contact Form State
  const [heroFormData, setHeroFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });
  const [heroFormSubmitted, setHeroFormSubmitted] = useState(false);

  // Floating Chatbot Widget State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; text: string; sender: 'user' | 'assistant'; time: string }>>([
    {
      id: '1',
      text: "Hello! I'm your Powershift Assistant. How can I help you transition to clean, cost-efficient solar energy today?",
      sender: 'assistant',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  const handleSendChatMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      text: chatInput.trim(),
      sender: 'user' as const,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const term = chatInput.trim().toLowerCase();
    setChatInput('');

    // Pre-programmed high-contrast helpful assistant guidance lines
    setTimeout(() => {
      let responseText = "Thank you for messaging! For custom system sizing and personalized pricing assessments, please complete our Digital Assessment Form at the top of the page, or speak immediately with an engineer via phone at (800) 555-ROOF.";
      
      if (term.includes('price') || term.includes('cost') || term.includes('saving') || term.includes('rate') || term.includes('bill') || term.includes('how much')) {
        responseText = "Our Tier-1 designed systems routinely cut monthly utility power bills by up to 80%. Payback periods are exceptionally short, typically showing standard ROI outcomes in 3 to 5 years.";
      } else if (term.includes('solar') || term.includes('panel') || term.includes('battery') || term.includes('tesla') || term.includes('enphase')) {
        responseText = "Powershift works strictly with industry-certified Tier-1 partners like Tesla Energy, SunPower, and Enphase to build and integrate high-efficiency residential and commercial clean power systems.";
      } else if (term.includes('hello') || term.includes('hi') || term.includes('hey') || term.includes('assistant') || term.includes('help')) {
        responseText = "Hello! I am standing by to answer your technical and pricing queries. Ask me about our top-tier technology partners, average ROI timelines, or installation workflows!";
      } else if (term.includes('warranty') || term.includes('guarantee') || term.includes('quality') || term.includes('test')) {
        responseText = "We offer a 25-year structural and performance warranty, accompanied by active circuit testing and certified solar engineering protocols prior to grid synchronization.";
      }

      const assistantMsg = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant' as const,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    }, 700);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleHeroInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHeroFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }
    setFormSubmitted(true);
  };

  const handleHeroFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroFormData.name || !heroFormData.email || !heroFormData.phone) {
      return;
    }
    setHeroFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Residential',
      message: ''
    });
    setFormSubmitted(false);
  };

  const resetHeroForm = () => {
    setHeroFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Residential',
      message: ''
    });
    setHeroFormSubmitted(false);
  };

  // Helper to resolve Icons beautifully based on service id
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'residential':
        return <Home className="w-8 h-8 text-solar-yellow-500" />;
      case 'commercial':
        return <Briefcase className="w-8 h-8 text-solar-yellow-500" />;
      case 'net-metering':
        return <ArrowLeftRight className="w-8 h-8 text-solar-yellow-500" />;
      case 'off-grid':
        return <Battery className="w-8 h-8 text-solar-yellow-500" />;
      case 'maintenance':
        return <Wrench className="w-8 h-8 text-solar-yellow-500" />;
      case 'consultation':
        return <FileText className="w-8 h-8 text-solar-yellow-500" />;
      default:
        return <Zap className="w-8 h-8 text-solar-yellow-500" />;
    }
  };

  // Helper to get Value Pillar icon
  const getPillarIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sun className="w-6 h-6 text-solar-yellow-500" />;
      case 1:
        return <ShieldCheck className="w-6 h-6 text-solar-yellow-500" />;
      case 2:
        return <Award className="w-6 h-6 text-solar-yellow-500" />;
      default:
        return <Zap className="w-6 h-6 text-solar-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-forest-50 font-sans text-stone-850 antialiased selection:bg-solar-yellow-500 selection:text-forest-950">
      
      {/* HEADER & MOBILE NAVIGATION BAR */}
      <header id="header" className="sticky top-0 z-50 bg-forest-950 border-b border-forest-800/40 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo placeholder left */}
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-solar-yellow-500 flex items-center justify-center shadow-lg transition-transform group-hover:scale-105 duration-300">
                <Sun className="w-6 h-6 text-forest-950 fill-forest-950" />
              </div>
              <div>
                <span className="font-display font-black tracking-tight text-xl text-white block">
                  POWERSHIFT
                </span>
                <span className="text-[10px] uppercase tracking-widest text-solar-yellow-500 font-mono block -mt-1 font-bold">
                  Solar Installation
                </span>
              </div>
            </a>

            {/* Links center */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-white hover:text-solar-yellow-500 font-medium transition-colors duration-200">Services</a>
              <a href="#why-choose-us" className="text-white hover:text-solar-yellow-500 font-medium transition-colors duration-200">About</a>
              <a href="#portfolio" className="text-white hover:text-solar-yellow-500 font-medium transition-colors duration-200">Portfolio</a>
              <a href="#testimonials" className="text-white hover:text-solar-yellow-500 font-medium transition-colors duration-200">Case Studies</a>
            </nav>

            {/* CTA action button right */}
            <div className="hidden md:block">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 px-5 py-2.5 rounded-lg font-display font-bold text-sm tracking-wide shadow-md transition-all duration-250 transform active:scale-95"
              >
                <span>Get Started</span>
                <ChevronRight className="w-4 h-4 text-forest-950 stroke-[3]" />
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-white hover:bg-forest-900 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-forest-950 border-t border-forest-800"
            >
              <div className="px-4 pt-4 pb-6 space-y-3">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-white hover:bg-forest-900 font-medium transition-colors"
                >
                  Services
                </a>
                <a
                  href="#why-choose-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-white hover:bg-forest-900 font-medium transition-colors"
                >
                  About Our Engr
                </a>
                <a
                  href="#portfolio"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-white hover:bg-forest-900 font-medium transition-colors"
                >
                  Portfolio
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-white hover:bg-forest-900 font-medium transition-colors"
                >
                  Case Studies & ROI
                </a>
                <div className="pt-4 border-t border-forest-800">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 bg-solar-yellow-500 text-forest-950 px-4 py-3 rounded-lg font-display font-bold text-center text-sm"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[85vh] flex items-center bg-forest-950 overflow-hidden">
        {/* Background Image with Dark Tint Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroSolarPanels}
            alt="Modern solar panels aligned beautifully under high daylight irradiance representing Powershift Solar excellence"
            className="w-full h-full object-cover object-center opacity-45 scale-105 motion-safe:animate-[pulse_12s_infinite]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-80" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Bold, left-aligned typography */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-forest-800/90 border border-forest-600/50 rounded-full text-xs font-mono font-bold uppercase tracking-widest text-solar-yellow-400 mb-6"
              >
                <Zap className="w-3.5 h-3.5 fill-solar-yellow-400 animate-bounce" />
                <span>Renewable Energy System Specialist</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none mb-6"
              >
                Power Smarter.<br />
                <span className="text-solar-yellow-500">Save Bigger.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg sm:text-xl text-stone-300 font-sans leading-relaxed mb-8 max-w-2xl font-light"
              >
                Driving Global Change through reliable, high-efficiency solar installation services. Unlocking <strong className="font-semibold text-white">100% of your roof's power potential</strong> to immediately drop electric liabilities.
              </motion.p>

              {/* Overlapping Client Profiles & Served Statistics */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 mb-8 w-full"
              >
                {/* Overlapping Circles */}
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-forest-700 border-2 border-forest-950 flex items-center justify-center font-display font-bold text-[11px] text-white" title="Julian De Castro">
                    JD
                  </div>
                  <div className="w-10 h-10 rounded-full bg-solar-yellow-500 border-2 border-forest-950 flex items-center justify-center font-display font-bold text-[11px] text-forest-950" title="Victoria Morente">
                    VM
                  </div>
                  <div className="w-10 h-10 rounded-full bg-stone-700 border-2 border-forest-950 flex items-center justify-center font-display font-bold text-[11px] text-white" title="Marcus Vance">
                    MV
                  </div>
                  <div className="w-10 h-10 rounded-full bg-forest-600 border-2 border-forest-950 flex items-center justify-center font-display font-bold text-[11px] text-solar-yellow-400" title="Elena Cruz - Satisfied Customer">
                    EC
                  </div>
                </div>

                {/* Quantitative Metric */}
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-solar-yellow-500 fill-solar-yellow-500" />
                    ))}
                    <span className="font-mono text-xs font-bold text-solar-yellow-400 ml-1">5.0 Rating</span>
                  </div>
                  <p className="text-stone-300 text-sm mt-0.5 font-light">
                    Join <strong className="font-semibold text-white">1,450+ homes & businesses</strong>.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4"
              >
                <a
                  href="#contact"
                  className="text-center bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 font-display font-extrabold px-8 py-4 rounded-xl text-base tracking-wide shadow-lg hover:shadow-solar-yellow-500/15 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Get a Quote
                </a>
                <a
                  href="tel:09354796321"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-display font-bold px-8 py-4 border-2 border-white/80 hover:border-white rounded-xl text-base tracking-wide transition-all duration-200"
                >
                  <Phone className="w-4 h-4 text-solar-yellow-500 fill-solar-yellow-500" />
                  <span>Call: 0935 479 6321</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: High-conversion assessment form card */}
            <div className="lg:col-span-6 w-full">
              <div className="w-full bg-forest-900/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-forest-800 shadow-2xl text-white">
                <AnimatePresence mode="wait">
                  {!heroFormSubmitted ? (
                    <motion.form
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleHeroFormSubmit}
                      className="space-y-4"
                      id="hero-contact-form"
                    >
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-solar-yellow-400 font-bold block mb-1">
                          Calculated Payback Projection
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                          Request Yield Assessment
                        </h3>
                        <p className="text-stone-300 text-xs font-sans mt-1">
                          Let us analyze your roof to calculate exact prospective energy payout logs.
                        </p>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-stone-300 tracking-wider mb-1.5">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={heroFormData.name}
                          onChange={handleHeroInputChange}
                          required
                          placeholder="e.g. Julian Crisanto"
                          className="w-full bg-forest-950/80 border border-forest-800/80 text-white rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all placeholder:text-stone-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono font-bold uppercase text-stone-300 tracking-wider mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={heroFormData.email}
                            onChange={handleHeroInputChange}
                            required
                            placeholder="e.g. name@company.com"
                            className="w-full bg-forest-950/80 border border-forest-800/80 text-white rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all placeholder:text-stone-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono font-bold uppercase text-stone-300 tracking-wider mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={heroFormData.phone}
                            onChange={handleHeroInputChange}
                            required
                            placeholder="e.g. 0917 123 4567"
                            className="w-full bg-forest-950/80 border border-forest-800/80 text-white rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all placeholder:text-stone-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-stone-300 tracking-wider mb-1.5">
                          Project Type
                        </label>
                        <div className="relative">
                          <select
                            name="projectType"
                            value={heroFormData.projectType}
                            onChange={handleHeroInputChange}
                            className="w-full bg-forest-950/80 border border-forest-800/80 text-white rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm appearance-none cursor-pointer"
                          >
                            <option value="Residential" className="bg-forest-950 text-white">Residential Solar (1-15kW)</option>
                            <option value="Commercial" className="bg-forest-950 text-white">Commercial & Industrial (15kW-500kW+)</option>
                            <option value="Net Metering Only" className="bg-forest-950 text-white">Net Metering Integration Only</option>
                            <option value="Hybrid Battery Only" className="bg-forest-950 text-white">Off-grid / Backup Battery Vault Setup</option>
                            <option value="Consultation" className="bg-forest-950 text-white">Technical Consult / Drone Scan Only</option>
                          </select>
                          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-stone-400">
                            <ChevronRight className="w-4 h-4 rotate-90" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold uppercase text-stone-300 tracking-wider mb-1.5">
                          Additional Project Notes (Optional)
                        </label>
                        <textarea
                          name="message"
                          value={heroFormData.message}
                          onChange={handleHeroInputChange}
                          rows={2}
                          placeholder="Tell us about your estimated monthly bill or roof material..."
                          className="w-full bg-forest-950/80 border border-forest-800/80 text-white rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all placeholder:text-stone-500 resize-none"
                        />
                      </div>

                      <div>
                        <button
                          type="submit"
                          className="w-full bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 font-display font-extrabold py-3.5 rounded-xl text-sm tracking-wide shadow-md transition-all uppercase duration-250 transform active:scale-97 cursor-pointer"
                        >
                          Submit Request
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4 text-center py-4"
                    >
                      <div className="w-12 h-12 bg-forest-950 text-solar-yellow-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                        <Check className="w-6 h-6 stroke-[3]" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-xl font-black text-white">
                          Inquiry Received!
                        </h3>
                        <p className="text-stone-300 text-xs leading-relaxed">
                          Thank you, <strong className="font-bold text-solar-yellow-400">{heroFormData.name}</strong>. Your technical solar assessment file has been initialized successfully.
                        </p>
                      </div>

                      <div className="p-4 bg-forest-950/80 rounded-xl border border-forest-800/80 text-left space-y-1.5 max-w-sm mx-auto">
                        <span className="text-[9px] font-mono text-stone-400 block uppercase">Project ID Track</span>
                        <span className="font-mono text-xs font-bold text-white block">POWERSHIFT-ROI-{Math.floor(Math.random() * 9000) + 1000}</span>
                        
                        <div className="pt-1.5 border-t border-forest-800 flex items-center justify-between text-xs text-stone-300">
                          <span>Project Type:</span>
                          <span className="font-semibold text-solar-yellow-400">{heroFormData.projectType}</span>
                        </div>
                      </div>

                      <p className="text-[10px] text-stone-400 leading-normal">
                        Our certified engineer or technician from <strong className="font-semibold text-white">Powershift Solar Services</strong> will contact you via phone (<span className="text-white underline">{heroFormData.phone}</span>) within 2 business hours.
                      </p>

                      <div>
                        <button
                          onClick={resetHeroForm}
                          className="text-xs font-mono font-bold text-solar-yellow-400 hover:text-solar-yellow-300 uppercase tracking-widest block mx-auto underline mt-2"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PARTNERED COMPANIES SECTION */}
      <section className="bg-stone-100 border-b border-stone-200/80 py-14 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <p className="text-center text-[10px] font-mono uppercase tracking-[0.15em] text-stone-500 font-bold">
            Authorized Tier-1 Technology Integration Partners
          </p>
        </div>
        <div className="relative flex overflow-x-hidden w-full">
          {/* Outer sliding container */}
          <div className="flex gap-14 items-center shrink-0 min-w-full animate-scroll-right whitespace-nowrap">
            {/* Block 1 */}
            <div className="flex items-center justify-around gap-14 shrink-0 min-w-full px-6">
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Sun className="w-7.5 h-7.5 text-solar-yellow-600 animate-pulse" /> SUNPOWER CO.
              </span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Zap className="w-7.5 h-7.5 text-solar-yellow-500 animate-bounce-slow" /> TESLA ENERGY
              </span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">SMA INVERTERS</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">FRONIUS GLOBAL</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">CANADIAN SOLAR</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">SOLAREDGE</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">REC GROUP</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">HANWHA Q-CELLS</span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Battery className="w-7.5 h-7.5 text-forest-700" /> ENPHASE ENERGY
              </span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Leaf className="w-7.5 h-7.5 text-forest-700 animate-pulse" /> SUNGROW POWER
              </span>
            </div>
            {/* Block 2 (Identical clone) */}
            <div className="flex items-center justify-around gap-14 shrink-0 min-w-full px-6">
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Sun className="w-7.5 h-7.5 text-solar-yellow-600 animate-pulse" /> SUNPOWER CO.
              </span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Zap className="w-7.5 h-7.5 text-solar-yellow-500 animate-bounce-slow" /> TESLA ENERGY
              </span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">SMA INVERTERS</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">FRONIUS GLOBAL</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">CANADIAN SOLAR</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">SOLAREDGE</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">REC GROUP</span>
              <span className="font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">HANWHA Q-CELLS</span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Battery className="w-7.5 h-7.5 text-forest-700" /> ENPHASE ENERGY
              </span>
              <span className="flex items-center gap-3.5 font-display font-extrabold text-stone-500 text-2xl md:text-3xl tracking-wider">
                <Leaf className="w-7.5 h-7.5 text-forest-700 animate-pulse" /> SUNGROW POWER
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM STATEMENT SECTION */}
      <section id="problem-section" className="py-24 lg:py-32 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Image Left Column */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col">
              <div className="relative group h-full flex flex-col">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-forest-800 to-solar-yellow-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-80 lg:h-full bg-stone-100 border border-stone-200/60 shadow-xl flex">
                  <img
                    src={powerGridBurden}
                    alt="Traditional aging electrical infrastructure against a dense smoky sky representing burden of coal dependency"
                    className="w-full h-full object-cover transform transition duration-700 hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-red-950/90 border border-red-500/30 text-red-400 px-3 py-1 rounded text-xs font-mono font-bold tracking-tight">
                    CRITICAL INEFFICIENCY
                  </div>
                </div>
              </div>
            </div>

            {/* Text Right Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center lg:pl-6">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
                The Energy Vulnerability
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-black text-forest-900 leading-tight mb-4">
                The Burden of Traditional Power
              </h2>
              
              <div className="text-stone-700 font-light leading-relaxed text-base sm:text-lg">
                <p>
                  Today's homeowners and businesses are trapped under skyrocketing electricity rates, chronic grid instability, and frequent blackouts from aging, fossil-fuel-reliant grids. Compounding these immediate financial costs is a massive carbon footprint that compromises both your budget and the environment.
                </p>
              </div>

              {/* Problem Micro-badges inspired by user request */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-6">
                {/* Badge 1 */}
                <div className="flex items-center gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-forest-50 flex items-center justify-center text-forest-700 shrink-0 shadow-sm">
                    <TrendingUp className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-stone-900 text-sm leading-tight">Rate Inflation</h4>
                    <p className="text-stone-500 text-xs mt-1 font-sans font-light">Uncontrolled utility pricing spikes.</p>
                  </div>
                </div>
                {/* Badge 2 */}
                <div className="flex items-center gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-forest-50 flex items-center justify-center text-forest-700 shrink-0 shadow-sm">
                    <AlertTriangle className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-stone-900 text-sm leading-tight">Grid Insecurity</h4>
                    <p className="text-stone-500 text-xs mt-1 font-sans font-light">Frequent blackouts & grid failure.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SOLUTION STATEMENT SECTION */}
      <section id="solution-section" className="py-24 lg:py-32 bg-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Text Left Column */}
            <div className="lg:col-span-6 flex flex-col justify-center lg:pr-6">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-solar-yellow-600 font-bold mb-4 block">
                The Powershift Path
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-5.5xl font-black text-forest-900 leading-tight mb-4">
                Take Control of Your Energy Future
              </h2>
              
              <div className="text-stone-700 font-light leading-relaxed text-base sm:text-lg">
                <p>
                  <strong className="font-semibold text-forest-800">Powershift Solar Services</strong> delivers custom, master-engineered designs to permanently break grid dependence, effectively reducing your monthly electricity bills by up to 80%. We carefully manage the entire transition end-to-end—from digital site modeling to seamless, professional grid synchronization.
                </p>
              </div>

              {/* Exact user-requested micro-badges */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-6">
                {/* Badge 1 */}
                <div className="flex items-center gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-forest-700 shrink-0 shadow-sm border border-stone-200/55">
                    <Leaf className="w-5.5 h-5.5 text-forest-700" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-stone-900 text-sm leading-tight">Eco-Friendly</h4>
                    <p className="text-stone-500 text-xs mt-1 font-sans font-light">100% clean, renewable energy.</p>
                  </div>
                </div>
                {/* Badge 2 */}
                <div className="flex items-center gap-3.5 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-forest-700 shrink-0 shadow-sm border border-stone-200/55">
                    <TrendingUp className="w-5.5 h-5.5 text-forest-700" />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-stone-900 text-sm leading-tight">ROI Driven</h4>
                    <p className="text-stone-500 text-xs mt-1 font-sans font-light">Payback within 3-5 years.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Right Column */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative group h-full flex flex-col">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-solar-yellow-500 to-forest-700 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
                <div className="relative overflow-hidden rounded-2xl h-64 sm:h-80 lg:h-full bg-stone-100 border border-stone-200/60 shadow-xl flex">
                  <img
                    src={solarTechnicianWork}
                    alt="Attentive certified solar technician inspects beautiful tight solar panel frames in daytime"
                    className="w-full h-full object-cover transform transition duration-700 hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 bg-forest-950/90 border border-forest-700/50 text-solar-yellow-400 px-3 py-1.5 rounded text-xs font-mono font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-solar-yellow-500" />
                    CERTIFIED STRUCTURAL DEPLOYMENT
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OFFERED SERVICES SECTION (3x2 Clean Grid) */}
      <section id="services" className="py-20 lg:py-28 bg-white border-b border-stone-250">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-forest-700 font-bold block mb-4">
              Our Capabilities Portfolio
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none mb-6">
              What We Offer: Engineered for Efficiency
            </h2>
            <p className="text-stone-600 font-sans text-base sm:text-lg">
              Precision-designed micro-utility networks customized to extract maximum solar yield. No shortcuts, no compromises, only Tier-1 materials.
            </p>
          </div>

          {/* 4-Column Row Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.slice(0, 4).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between overflow-hidden bg-forest-50 border border-stone-200 hover:border-forest-700 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Service Card Image Header */}
                  <div className="relative h-44 sm:h-48 w-full bg-stone-100 rounded-t-2xl">
                    {/* Image Mask Wrapper */}
                    <div className="w-full h-full overflow-hidden rounded-t-2xl relative">
                      <img
                        src={service.imagePath}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                    </div>
                    
                    {/* Badge */}
                    <span className="absolute top-4 right-4 text-[10px] font-mono font-bold tracking-wider text-forest-950 uppercase bg-solar-yellow-500 px-2.5 py-1 rounded shadow-md z-10">
                      {service.badge}
                    </span>

                    {/* Floating Icon Container */}
                    <div className="absolute -bottom-7 left-6 w-14 h-14 bg-forest-950 flex items-center justify-center rounded-xl shadow-lg border-2 border-forest-50 group-hover:bg-forest-800 transition-colors z-10">
                      {getServiceIcon(service.id)}
                    </div>
                  </div>

                  {/* Title & Description with safe padding to clear floating icon */}
                  <div className="px-6 pt-12">
                    <h3 className="font-display text-lg font-bold text-forest-950 mb-2 group-hover:text-forest-800 transition-colors line-clamp-2 min-h-[3.5rem]">
                      {service.title}
                    </h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans mb-4 line-clamp-4">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-stone-200/60 mt-auto">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-forest-900 hover:text-solar-yellow-600 transition-colors"
                  >
                    <span>Inquire About Service</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PROJECT SHOWCASES SECTION (2 Large top, 3 Small below Grid) */}
      <section id="portfolio" className="py-20 lg:py-28 bg-forest-950 text-white relative overflow-hidden">
        {/* Abstract background vector accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-forest-800 rounded-full blur-3xl opacity-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-solar-yellow-600 rounded-full blur-3xl opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-solar-yellow-400 font-bold block mb-4">
              Pristine Infrastructure Deployments
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight leading-none mb-6">
              Excellence in Action: Featured Installations
            </h2>
            <p className="text-stone-300 font-sans text-base sm:text-lg font-light">
              We let our active megawatts speak. Take a transparent look at our custom-designed solar arrays converting sunlight to real savings.
            </p>
          </div>

          {/* Masonry / Structured Grid Layout */}
          <div className="space-y-8">
            
            {/* Top 2 Large Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectShowcasesData.slice(0, 2).map((project, idx) => (
                <div
                  key={project.id}
                  className="relative group rounded-2xl overflow-hidden h-[400px] border border-forest-800 shadow-2xl cursor-pointer"
                  onClick={() => setActiveProject(project.id)}
                  id={`project-lg-${project.id}`}
                >
                  {/* Photo bg */}
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent object-cover" />
                  
                  {/* Top Stats tag */}
                  <div className="absolute top-4 left-4 bg-solar-yellow-500 text-forest-950 px-3 py-1 text-xs font-mono font-bold uppercase rounded tracking-wide shadow-md">
                    {project.powerCapacity}
                  </div>

                  {/* Corner savings tag */}
                  <div className="absolute top-4 right-4 bg-forest-900/90 border border-forest-700 text-white px-3 py-1 text-xs font-mono font-medium rounded shadow">
                    {project.location}
                  </div>

                  {/* Bottom details */}
                  <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col justify-end">
                    <span className="text-xs font-mono font-bold text-solar-yellow-400 uppercase tracking-widest mb-1">
                      Featured Case Study
                    </span>
                    <h3 className="font-display text-2xl font-black text-white mb-2 leading-tight">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <TrendingUp className="w-5 h-5 text-solar-yellow-500" />
                      <span className="font-mono text-sm sm:text-base font-bold text-white tracking-wide">
                        {project.metrics.value}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom 3 Smaller Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projectShowcasesData.slice(2, 5).map((project, idx) => (
                <div
                  key={project.id}
                  className="relative group rounded-2xl overflow-hidden h-[300px] border border-forest-800/80 shadow-xl cursor-pointer"
                  onClick={() => setActiveProject(project.id)}
                  id={`project-sm-${project.id}`}
                >
                  {/* Photo bg */}
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  
                  {/* Top tags */}
                  <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md text-white border border-white/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wide rounded">
                    {project.powerCapacity}
                  </div>

                  {/* Bottom Details */}
                  <div className="absolute bottom-0 inset-x-0 p-5 flex flex-col justify-end">
                    <span className="text-[10px] font-mono text-solar-yellow-400 uppercase tracking-widest mb-1 block">
                      {project.location}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white mb-2 line-clamp-1">
                      {project.name}
                    </h4>
                    <span className="text-xs text-stone-300 font-mono flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-solar-yellow-500" />
                      {project.metrics.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Modal for detail lookup (optional interactivity without bloat) */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-forest-900 border border-forest-700 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-left shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 p-2 bg-forest-950 rounded-full text-stone-300 hover:text-white hover:bg-forest-800 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
                {(() => {
                  const p = projectShowcasesData.find(proj => proj.id === activeProject);
                  if (!p) return null;
                  return (
                    <div>
                      <div className="rounded-xl overflow-hidden h-48 mb-6 bg-forest-950">
                        <img src={p.imagePath} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <span className="inline-block bg-solar-yellow-500 text-forest-950 font-mono text-xs font-bold px-2 py-0.5 rounded uppercase mb-2">
                        {p.powerCapacity}
                      </span>
                      <h3 className="font-display text-2xl font-black text-white tracking-tight mb-2">
                        {p.name}
                      </h3>
                      <p className="font-mono text-xs text-solar-yellow-400 mb-4">{p.location}</p>
                      
                      <div className="bg-forest-950 p-4 rounded-xl border border-forest-800 space-y-2">
                        <span className="text-[11px] font-mono text-stone-400 block uppercase tracking-wider">{p.metrics.label}</span>
                        <span className="text-xl font-display font-extrabold text-white block">{p.metrics.value}</span>
                      </div>
                      
                      <p className="text-stone-300 text-sm font-sans mt-5 leading-relaxed">
                        Deploying premium Tier-1 technologies and certified mounting blueprints under the oversight of Powershift Solar guarantees seamless operation and verified grid synergy.
                      </p>

                      <div className="mt-6">
                        <a
                          href="#contact"
                          onClick={() => setActiveProject(null)}
                          className="block text-center bg-solar-yellow-500 text-forest-950 font-display font-bold py-3 rounded-lg text-sm tracking-wide"
                        >
                          Request Consultation Like This
                        </a>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </section>

      {/* 6. WHY CHOOSE US SECTION (Asymmetrical Split) */}
      <section id="why-choose-us" className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Left Side Column: Large high-contrast text card block aligned to stretch to equal height */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="bg-forest-900 text-white rounded-3xl p-8 sm:p-10 border border-forest-850 shadow-xl relative overflow-hidden h-full flex flex-col justify-between">
                <div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-solar-yellow-500 rounded-full blur-3xl opacity-10" />
                  
                  <span className="text-[11px] font-mono uppercase tracking-widest text-solar-yellow-400 font-bold block mb-4">
                    Uncompromised Integrity
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
                    Built Different.<br />Engineered for Performance.
                  </h3>
                  
                  <p className="text-stone-250 leading-relaxed text-sm sm:text-base font-light mb-8">
                    We refuse to sell low-grade components or perform cookie-cutter installs. Our primary directive is to maximize actual kilowatt-hour production. That means custom roof engineering, perfect angle offsets, premium structural clamps, and standard circuit testing.
                  </p>
                </div>

                <div className="pt-6 border-t border-forest-800 flex items-center gap-4 mt-auto">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-forest-700 flex items-center justify-center font-mono text-[10px] font-bold ring-2 ring-forest-900 text-white">99%</div>
                    <div className="w-8 h-8 rounded-full bg-solar-yellow-500 flex items-center justify-center font-mono text-[10px] font-bold ring-2 ring-forest-900 text-forest-950 font-sans">ROI</div>
                  </div>
                  <div>
                    <span className="text-xs text-stone-300 font-mono block">Active Performance Rating</span>
                    <span className="text-sm font-bold text-white block">100% Roof Area Optimization</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Column: Stacked list of 3 vertical value pillars aligned height-wise */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <ul className="space-y-6 h-full flex flex-col justify-between">
                {valuePillarsData.map((pillar, i) => (
                  <li
                    key={pillar.id}
                    className="group flex gap-6 sm:gap-8 bg-stone-50/60 hover:bg-forest-50/50 p-6 sm:p-8 rounded-2xl border border-stone-200/75 transition-all duration-300 flex-1 flex items-center hover:shadow-md"
                  >
                    {/* Big double-digit number + diagonal slash visual separation */}
                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <span className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-forest-900 tracking-tighter leading-none select-none">
                        0{pillar.id}
                      </span>
                      <span className="text-stone-300/80 font-light text-2xl sm:text-4.5xl select-none leading-none">/</span>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-lg sm:text-xl font-extrabold text-forest-950 mb-2 leading-tight group-hover:text-forest-800 transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                        {pillar.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SECTION (3-Column Grid) */}
      <section id="testimonials" className="py-20 lg:py-28 bg-forest-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <span className="text-xs font-mono uppercase tracking-widest text-forest-700 font-bold block mb-4">
              Real-World Verified Gains
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none mb-6">
              Let Our Savings Do the Talking
            </h2>
            <p className="text-stone-600 font-sans text-base sm:text-lg">
              We monitor home energy accounts live. Read verified statements from industrial partners and private homeowners alike who made the Powershift switch.
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white border border-stone-200 rounded-2xl p-8 flex flex-col justify-between shadow-md hover:shadow-lg transition-shadow duration-250 relative"
                id={`testimonial-card-${testimonial.id}`}
              >
                <div>
                  {/* Rating block */}
                  <div className="flex items-center gap-1 text-solar-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-solar-yellow-500 animate-pulse text-solar-yellow-600" />
                    ))}
                  </div>

                  {/* Quote block */}
                  <p className="text-stone-700 text-sm sm:text-base italic leading-relaxed font-sans mb-8">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Author Block */}
                <div className="pt-6 border-t border-stone-100 flex items-center gap-4">
                  <div className="w-10 h-10 bg-forest-800 rounded-full flex items-center justify-center text-white ring-2 ring-forest-100">
                    <span className="font-mono font-bold text-sm text-solar-yellow-500">
                      {testimonial.author.split(' ').pop()?.charAt(0) || 'P'}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-stone-900 text-sm sm:text-base leading-tight">
                      {testimonial.author}
                    </h5>
                    <span className="text-xs text-stone-500 block">
                      {testimonial.role} — <strong className="font-mono text-[9px] uppercase font-semibold text-forest-700">{testimonial.location}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. CTA & CONTACT SECTION (Split 50/50 Screen) */}
      <section id="contact" className="bg-white border-b border-stone-200 min-h-[600px] flex items-stretch">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col lg:flex-row gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Bold text CTA block */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-forest-700 font-bold block mb-2">
                Initiate Today
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-forest-900 tracking-tight leading-none">
                Your Clean Energy Transition Starts With A Conversation.
              </h2>
              
              <div className="text-stone-600 leading-relaxed space-y-4 max-w-lg text-base sm:text-lg font-light">
                <p>
                  Do not stay victim to tariff increases. Request a custom assessment: We map your specific roof shading matrix, calculate annual yields, and outline exact amortization payback structures with 100% transparency.
                </p>
              </div>

              {/* Contact info list */}
              <div className="pt-8 border-t border-stone-200 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-forest-900 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-solar-yellow-500" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-500 font-mono block">Direct Telephone Hotline</span>
                    <a href="tel:09354796321" className="text-lg font-display font-extrabold text-forest-950 hover:text-solar-yellow-600 transition-colors">
                      0935 479 6321
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-forest-900 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-solar-yellow-500" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-500 font-mono block">Official Sales Inquiry Hub</span>
                    <a href="mailto:solar.consult@powershift.services" className="text-base font-medium text-forest-900 hover:text-solar-yellow-600 transition-colors">
                      solar.consult@powershift.services
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-forest-900 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-solar-yellow-500" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-stone-500 font-mono block">Corporate HQ & Showroom</span>
                    <span className="text-sm text-stone-700 block">
                      Block 12, Energy Boulevard Industrial Hub, Calabarzon region
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flat design social link icon placeholders at the bottom */}
            <div className="pt-10 lg:pt-0">
              <span className="text-[10px] uppercase font-mono tracking-widest text-stone-400 block mb-3">
                Follow Sustainable Progress
              </span>
              <div className="flex items-center gap-3">
                <a href="#" className="w-9 h-9 border border-stone-200 text-stone-600 hover:text-forest-900 hover:border-forest-900 rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 border border-stone-200 text-stone-600 hover:text-forest-900 hover:border-forest-900 rounded-full flex items-center justify-center transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 border border-stone-200 text-stone-600 hover:text-forest-900 hover:border-forest-900 rounded-full flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 border border-stone-200 text-stone-600 hover:text-forest-900 hover:border-forest-900 rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
              <div className="mt-4 text-[11px] font-mono text-stone-400 block">
                © 2026 Powershift Solar Installation Services. All Rights Reserved.
              </div>
            </div>
          </div>

          {/* Right Column: High-contrast, clean-bordered input card form or Success Alert of CTA */}
          <div className="w-full lg:w-1/2 flex items-start">
            <div className="w-full bg-forest-50 p-8 sm:p-10 rounded-3xl border border-stone-250 shadow-md">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                    id="contact-form"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-black text-forest-950 mb-1">
                        Request Yield Assessment
                      </h3>
                      <p className="text-stone-500 text-sm font-sans">
                        Let us analyze your roof to calculate exact prospective energy payout logs. All fields are required.
                      </p>
                    </div>

                    <div className="relative group">
                      <label className="block text-xs font-mono font-bold uppercase text-forest-900 tracking-wider mb-2">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g. Julian Crisanto"
                        className="w-full bg-white border border-stone-300 text-stone-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono font-bold uppercase text-forest-900 tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g. name@company.com"
                          className="w-full bg-white border border-stone-300 text-stone-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-bold uppercase text-forest-900 tracking-wider mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="e.g. 0917 123 4567"
                          className="w-full bg-white border border-stone-300 text-stone-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-forest-900 tracking-wider mb-2">
                        Project Type
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-stone-300 text-stone-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all appearance-none cursor-pointer"
                      >
                        <option value="Residential">Residential Solar (1-15kW)</option>
                        <option value="Commercial">Commercial & Industrial (15kW-500kW+)</option>
                        <option value="Net Metering Only">Net Metering Integration Only</option>
                        <option value="Hybrid Battery Only">Off-gird / Backup Battery Vault Setup</option>
                        <option value="Consultation">Technical Consult / Drone Scan Only</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-forest-900 tracking-wider mb-2">
                        Additional Project Notes
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Tell us about your estimated current monthly power bill or roof material..."
                        className="w-full bg-white border border-stone-300 text-stone-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-solar-yellow-500 focus:border-transparent text-sm transition-all"
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        className="w-full bg-solar-yellow-500 hover:bg-solar-yellow-400 text-forest-950 font-display font-extrabold py-4 rounded-xl text-base tracking-wide shadow-md transition-all uppercase duration-250 transform active:scale-97 cursor-pointer"
                      >
                        Submit Request
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 text-center py-6"
                  >
                    <div className="w-16 h-16 bg-forest-900 text-solar-yellow-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl font-black text-forest-950">
                        Inquiry Received!
                      </h3>
                      <p className="text-stone-700 text-sm leading-relaxed">
                        Thank you, <strong className="font-bold text-forest-900">{formData.name}</strong>. Your technical solar assessment file has been initialized successfully.
                      </p>
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-stone-200 text-left space-y-2 max-w-sm mx-auto">
                      <span className="text-[10px] font-mono text-stone-500 block uppercase">Project ID Track</span>
                      <span className="font-mono text-xs font-bold text-forest-950 block">POWERSHIFT-ROI-{Math.floor(Math.random() * 9000) + 1000}</span>
                      
                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                        <span>Project Type:</span>
                        <span className="font-semibold text-forest-900">{formData.projectType}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-stone-600">
                        <span>Call-back Phone:</span>
                        <span className="font-semibold text-forest-900">{formData.phone}</span>
                      </div>
                    </div>

                    <p className="text-[12px] text-stone-500">
                      Our certified engineer Julian de Castro or a technician from <strong className="font-semibold">Powershift Solar Installation Services</strong> will contact you via phone or email (<span className="underline">{formData.email}</span>) within 2 business hours.
                    </p>

                    <div>
                      <button
                        onClick={resetForm}
                        className="text-xs font-mono font-bold text-forest-800 hover:text-solar-yellow-600 uppercase tracking-widest block mx-auto underline mt-4"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-forest-950 text-white border-t border-forest-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-solar-yellow-500 flex items-center justify-center">
                <Sun className="w-5 h-5 text-forest-950 fill-forest-950" />
              </div>
              <span className="font-display font-black tracking-tight text-lg text-white">
                POWERSHIFT
              </span>
            </div>
            
            <nav className="flex flex-wrap justify-center gap-6 text-xs font-mono font-medium text-stone-400">
              <a href="#services" className="hover:text-solar-yellow-500 transition-colors">SERVICES</a>
              <a href="#why-choose-us" className="hover:text-solar-yellow-500 transition-colors">ABOUT QUALITY</a>
              <a href="#portfolio" className="hover:text-solar-yellow-500 transition-colors">ACTIVE PROJECTS</a>
              <a href="#testimonials" className="hover:text-solar-yellow-500 transition-colors">CLIENT TESTIMONIALS</a>
              <a href="#contact" className="hover:text-solar-yellow-500 transition-colors">SOLAR HOTLINE</a>
            </nav>
            
            <div className="text-[10px] font-mono text-stone-500">
              Enterprise Green Power License #EPL-2026-935
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget Overlay */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-sans flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-[calc(100vw-2rem)] sm:w-[380px] h-[480px] max-h-[75vh] sm:max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-stone-200/80 flex flex-col overflow-hidden z-50"
            >
              {/* Chat Header: Deep Forest Green (#0B4619) */}
              <div className="bg-[#0B4619] px-4 py-4 flex items-center justify-between text-white border-b border-[#093613]">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#F2C100] font-bold">
                      <Sun className="w-5 h-5 fill-[#F2C100]" />
                    </div>
                    {/* Active Online indicator dot: blinking green effect */}
                    <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border border-white"></span>
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-sm leading-tight text-white">Powershift Assistant</h3>
                    <p className="text-[10px] text-green-300 font-mono tracking-wider flex items-center gap-1 mt-0.5">
                      ONLINE NOW
                    </p>
                  </div>
                </div>
                
                {/* Close window X button */}
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
                  aria-label="Close Chat"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Message scrollable area with subtle gray background */}
              <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-3.5 shadow-sm text-xs sm:text-sm leading-relaxed ${
                        isUser 
                          ? 'bg-[#0B4619] text-white rounded-br-none' 
                          : 'bg-white text-stone-800 border border-stone-200/50 rounded-bl-none'
                      }`}>
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                        <span className={`block text-[9px] mt-1.5 font-mono ${
                          isUser ? 'text-white/60 text-right' : 'text-stone-400'
                        }`}>
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Input Footer: Clean white with Solar Yellow send arrow */}
              <form 
                onSubmit={handleSendChatMessage}
                className="bg-white p-3 border-t border-stone-200/80 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 bg-stone-50 border border-stone-100 rounded-xl text-stone-800 text-xs sm:text-sm placeholder-stone-400 focus:outline-none focus:border-[#0B4619] focus:bg-white transition-all"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="w-10 h-10 rounded-xl bg-[#F2C100] hover:bg-[#d4a800] disabled:bg-stone-100 disabled:text-stone-300 text-forest-950 flex items-center justify-center shadow-md transition-all active:scale-95 disabled:pointer-events-none shrink-0 cursor-pointer"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4 fill-current text-forest-950" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAB (Closed state trigger icon only) */}
        {!isChatOpen && (
          <button
            onClick={() => setIsChatOpen(true)}
            className="w-14 h-14 rounded-full bg-[#0B4619] shadow-xl border border-forest-850 hover:scale-105 active:scale-95 transition-all text-white flex items-center justify-center cursor-pointer relative group"
            aria-label="Open Chat Assistant"
          >
            {/* Ambient slow pulse surrounding ripple edge */}
            <span className="absolute -inset-1 rounded-full bg-[#0B4619]/30 animate-pulse -z-10 group-hover:scale-110 transition-all duration-300" />
            
            {/* Floating indicator */}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F2C100] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#F2C100]"></span>
            </span>
            
            {/* Bold message symbol ONLY */}
            <MessageSquare className="w-6 h-6 text-white stroke-[2.5]" />
          </button>
        )}
      </div>

    </div>
  );
}
