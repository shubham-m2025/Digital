import { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster, toast } from "sonner";
import { 
  Menu, X, Code, Palette, Video, FileText, Share2, PenTool, 
  Mail, Phone, MapPin, ArrowRight, ExternalLink, CheckCircle,
  Instagram, Twitter, Linkedin, Youtube
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from "@/components/ui/select";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const WHATSAPP_NUMBER = "+919999999999";

// Services Data
const services = [
  {
    id: 1,
    title: "Website Development",
    description: "Custom, responsive websites built with modern technologies",
    price: "Starting ₹15,000",
    icon: Code,
    featured: true
  },
  {
    id: 2,
    title: "Logo Design",
    description: "Unique brand identities that make you stand out",
    price: "Starting ₹3,000",
    icon: Palette
  },
  {
    id: 3,
    title: "Video Editing",
    description: "Professional video editing for YouTube & social media",
    price: "Starting ₹2,000",
    icon: Video
  },
  {
    id: 4,
    title: "Resume Design",
    description: "ATS-friendly resumes that get you interviews",
    price: "Starting ₹500",
    icon: FileText
  },
  {
    id: 5,
    title: "Social Media Handling",
    description: "Complete social media management & growth",
    price: "Starting ₹5,000/month",
    icon: Share2
  },
  {
    id: 6,
    title: "Thumbnail Design",
    description: "Eye-catching thumbnails for YouTube & Instagram",
    price: "Starting ₹200",
    icon: PenTool
  },
  {
    id: 7,
    title: "Story / Script Writing",
    description: "Engaging scripts for videos, ads & content",
    price: "Starting ₹1,000",
    icon: FileText
  }
];

// Portfolio Data
const portfolioItems = [
  {
    id: 1,
    title: "E-Commerce Website",
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    title: "Brand Identity",
    category: "Logo Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    title: "YouTube Channel",
    category: "Video Editing",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Tech Startup Logo",
    category: "Logo Design",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Social Media Campaign",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    title: "Portfolio Website",
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop"
  }
];

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

// Loading Screen
const LoadingScreen = () => (
  <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-50">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      <div className="loader mx-auto mb-4"></div>
      <p className="text-neutral-400 font-body text-sm uppercase tracking-widest">Loading...</p>
    </motion.div>
  </div>
);

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Services", "Portfolio", "About", "Contact"];

  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/5" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" data-testid="navbar-logo" className="font-heading text-2xl font-bold text-white">
            VIJAY<span className="text-electric">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                data-testid={`nav-${link.toLowerCase()}`}
                onClick={() => scrollToSection(link)}
                className="text-neutral-400 hover:text-white transition-colors duration-200 text-sm font-medium uppercase tracking-wider"
              >
                {link}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              data-testid="navbar-cta"
              onClick={() => scrollToSection("contact")}
              className="bg-electric hover:bg-blue-600 text-white rounded-full px-6"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-toggle"
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link}
                  data-testid={`mobile-nav-${link.toLowerCase()}`}
                  onClick={() => scrollToSection(link)}
                  className="block w-full text-left text-neutral-400 hover:text-white py-2 uppercase tracking-wider text-sm"
                >
                  {link}
                </button>
              ))}
              <Button
                data-testid="mobile-cta"
                onClick={() => scrollToSection("contact")}
                className="w-full bg-electric hover:bg-blue-600 text-white rounded-full mt-4"
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Hero Section
const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen relative flex items-center gradient-bg">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=1920&q=80')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl"
        >
          <motion.p 
            variants={fadeInUp}
            className="text-neutral-500 text-sm uppercase tracking-[0.3em] mb-6 font-body"
          >
            Digital Services Agency
          </motion.p>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-none mb-6"
          >
            <span className="text-white">Crafting</span>
            <br />
            <span className="text-electric glow-text">Digital</span>
            <br />
            <span className="text-white">Excellence</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mb-10 font-body font-light leading-relaxed"
          >
            Transform your brand with professional digital services. From stunning websites to captivating visuals, we bring your vision to life.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <Button
              data-testid="hero-portfolio-btn"
              onClick={() => scrollToSection("portfolio")}
              className="bg-electric hover:bg-blue-600 text-white rounded-full px-8 py-6 text-base font-medium"
            >
              View Portfolio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              data-testid="hero-contact-btn"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-neutral-700 text-white hover:bg-neutral-800 rounded-full px-8 py-6 text-base font-medium"
            >
              Contact Us
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12 gradient-bg-accent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.p variants={fadeInUp} className="text-neutral-500 text-sm uppercase tracking-[0.3em] mb-4">
            What We Offer
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-6xl font-bold uppercase tracking-tight text-white mb-16">
            Our Services
          </motion.h2>

          {/* Bento Grid */}
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              const isLarge = index === 0;
              
              return (
                <motion.div
                  key={service.id}
                  variants={fadeInUp}
                  data-testid={`service-card-${service.id}`}
                  className={`group relative bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 md:p-8 
                    hover:border-electric/50 transition-all duration-300 hover:scale-[1.02]
                    ${isLarge ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-electric/5 to-transparent" />
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-lg bg-electric/10 flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-colors">
                      <Icon className="w-6 h-6 text-electric" />
                    </div>
                    
                    <h3 className="font-heading text-xl md:text-2xl font-semibold text-white mb-3 uppercase tracking-tight">
                      {service.title}
                    </h3>
                    
                    <p className="text-neutral-400 text-sm md:text-base mb-4 font-body leading-relaxed">
                      {service.description}
                    </p>
                    
                    <p className="text-electric font-heading text-lg font-semibold">
                      {service.price}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Portfolio Section
const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.p variants={fadeInUp} className="text-neutral-500 text-sm uppercase tracking-[0.3em] mb-4">
            Our Work
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-6xl font-bold uppercase tracking-tight text-white mb-16">
            Portfolio
          </motion.h2>

          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {portfolioItems.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                data-testid={`portfolio-item-${item.id}`}
                className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-electric text-xs uppercase tracking-widest mb-2 font-body">
                    {item.category}
                  </p>
                  <h3 className="font-heading text-xl font-semibold text-white uppercase">
                    {item.title}
                  </h3>
                </div>

                {/* External link icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// About Section
const About = () => {
  const stats = [
    { value: "50+", label: "Projects Completed" },
    { value: "30+", label: "Happy Clients" },
    { value: "3+", label: "Years Experience" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 gradient-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Image */}
          <motion.div variants={fadeInUp} className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1758518727707-b023e285b709?w=800&h=800&fit=crop"
                alt="Team meeting"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-electric/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div variants={staggerContainer}>
            <motion.p variants={fadeInUp} className="text-neutral-500 text-sm uppercase tracking-[0.3em] mb-4">
              About Us
            </motion.p>
            <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mb-6">
              Your Digital Partner
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-neutral-400 text-lg leading-relaxed mb-6 font-body">
              We are a passionate team dedicated to delivering exceptional digital solutions. 
              From sleek websites to eye-catching designs, we help businesses establish a 
              powerful online presence.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-neutral-400 text-lg leading-relaxed mb-10 font-body">
              Our commitment to quality and attention to detail ensures that every project 
              we undertake exceeds expectations and drives real results.
            </motion.p>

            {/* Stats */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div key={index} variants={fadeInUp} className="text-center md:text-left">
                  <p className="font-heading text-3xl md:text-4xl font-bold text-electric mb-1">
                    {stat.value}
                  </p>
                  <p className="text-neutral-500 text-sm uppercase tracking-wider font-body">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.service) {
      newErrors.service = "Please select a service";
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", service: "", message: "" });
      setErrors({});
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "contact@vijaydigital.com" },
    { icon: Phone, label: "Phone", value: "+91 99999 99999" },
    { icon: MapPin, label: "Location", value: "India" }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 gradient-bg-accent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.p variants={fadeInUp} className="text-neutral-500 text-sm uppercase tracking-[0.3em] mb-4">
            Get In Touch
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-heading text-4xl md:text-6xl font-bold uppercase tracking-tight text-white mb-16">
            Contact Us
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <motion.div variants={staggerContainer}>
              <motion.p variants={fadeInUp} className="text-neutral-400 text-lg leading-relaxed mb-10 font-body">
                Ready to transform your digital presence? Get in touch with us and let's 
                discuss how we can help your business grow.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-6 mb-10">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div 
                      key={index} 
                      variants={fadeInUp}
                      className="flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-lg bg-electric/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-electric" />
                      </div>
                      <div>
                        <p className="text-neutral-500 text-sm uppercase tracking-wider font-body">
                          {item.label}
                        </p>
                        <p className="text-white font-medium">{item.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Social Links */}
              <motion.div variants={fadeInUp}>
                <p className="text-neutral-500 text-sm uppercase tracking-wider mb-4 font-body">
                  Follow Us
                </p>
                <div className="flex gap-4">
                  {[Instagram, Twitter, Linkedin, Youtube].map((Icon, index) => (
                    <a
                      key={index}
                      href="#"
                      data-testid={`social-link-${index}`}
                      className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-electric flex items-center justify-center transition-colors duration-200"
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div>
                  <Label htmlFor="name" className="text-neutral-400 text-sm uppercase tracking-wider">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    data-testid="contact-name-input"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`mt-2 bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-electric h-12 ${
                      errors.name ? "border-red-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email" className="text-neutral-400 text-sm uppercase tracking-wider">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    data-testid="contact-email-input"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`mt-2 bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-electric h-12 ${
                      errors.email ? "border-red-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="service" className="text-neutral-400 text-sm uppercase tracking-wider">
                    Select Service
                  </Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => {
                      setFormData(prev => ({ ...prev, service: value }));
                      if (errors.service) setErrors(prev => ({ ...prev, service: "" }));
                    }}
                  >
                    <SelectTrigger 
                      data-testid="contact-service-select"
                      className={`mt-2 bg-neutral-900 border-neutral-800 h-12 ${
                        errors.service ? "border-red-500" : ""
                      }`}
                    >
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-900 border-neutral-800">
                      {services.map((service) => (
                        <SelectItem 
                          key={service.id} 
                          value={service.title}
                          className="hover:bg-neutral-800"
                        >
                          {service.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service && (
                    <p className="text-red-500 text-sm mt-1">{errors.service}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message" className="text-neutral-400 text-sm uppercase tracking-wider">
                    Your Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    data-testid="contact-message-input"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={5}
                    className={`mt-2 bg-neutral-900 border-neutral-800 focus:ring-2 focus:ring-electric resize-none ${
                      errors.message ? "border-red-500" : ""
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  data-testid="contact-submit-btn"
                  disabled={isSubmitting}
                  className="w-full bg-electric hover:bg-blue-600 text-white rounded-full py-6 text-base font-medium disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-heading text-2xl font-bold text-white">
            VIJAY<span className="text-electric">.</span>
          </div>
          
          <p className="text-neutral-500 text-sm font-body text-center">
            © {new Date().getFullYear()} Vijay Digital Services. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// WhatsApp Button Component
const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-button"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110"
      style={{ backgroundColor: "#25D366" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="white"
        className="w-7 h-7"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
};

// Main App Component
function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: "#0a0a0a",
            color: "#fff",
            border: "1px solid #262626"
          }
        }}
      />
      
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Services />
            <Portfolio />
            <About />
            <Contact />
          </main>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}

export default App;
