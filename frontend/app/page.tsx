'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { clientAuth } from '@/lib/client-auth';
import { Toaster, toast } from 'react-hot-toast';

// Smooth scroll function
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Floating particle effect for background
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const size = Math.random() * 4 + 1;
  return (
    <div
      className="absolute rounded-full animate-particle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        background: `radial-gradient(circle, ${['#a855f7', '#ec4899', '#8b5cf6'][Math.floor(Math.random() * 3)]} 0%, transparent 100%)`,
        animationDelay: `${delay}s`,
        animationDuration: `${Math.random() * 20 + 20}s`,
        opacity: Math.random() * 0.3 + 0.1,
      }}
    />
  );
};

// Grid background component
const GridBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(to right, #4f46e5 1px, transparent 1px),
                           linear-gradient(to bottom, #4f46e5 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
};

// Glowing orb component
const GlowingOrb = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`absolute rounded-full blur-3xl opacity-30 animate-pulse-slow ${className}`} />
  );
};

// Intersection Observer hook for animations
const useOnScreen = (ref: React.RefObject<Element | null>, rootMargin = '0px') => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, rootMargin]);

  return isIntersecting;
};

// Enhanced fade in component with stagger support
const FadeInWhenVisible = ({ 
  children, 
  className = '',
  delay = 0 
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Animated counter component for stats
const AnimatedCounter = ({ value, label }: { value: number; label: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1500;
          const increment = value / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value]);

  return (
    <div ref={ref} className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-300" />
      <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 transition-all duration-300 hover:border-purple-500/30">
        <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          {count}{label.includes('Active Users') || label.includes('Uptime') ? '' : '+'}
        </div>
        <div className="text-gray-400 mt-4 font-medium tracking-wide">{label}</div>
      </div>
    </div>
  );
};

// Enhanced feature card component
const FeatureCard = ({
  title,
  description,
  icon,
  index
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) => {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
      <div className="relative bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 hover:border-purple-500/30 transition-all duration-300 hover:scale-[1.02]">
        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-3xl" />
      </div>
    </div>
  );
};

// Testimonial card component
const TestimonialCard = ({
  quote,
  name,
  role
}: {
  quote: string;
  name: string;
  role: string;
}) => {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300" />
      <div className="relative bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-purple-500/30 transition-all duration-300">
        <div className="flex mb-6">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-400 text-xl mr-1">★</span>
          ))}
        </div>
        <p className="text-gray-300 italic mb-8 text-lg leading-relaxed">"{quote}"</p>
        <div className="flex items-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xl mr-4">
            {name.charAt(0)}
          </div>
          <div>
            <div className="text-white font-semibold text-lg">{name}</div>
            <div className="text-gray-400 text-sm">{role}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Step component for how it works section
const Step = ({ number, title, description, delay }: { number: string; title: string; description: string; delay: number }) => {
  return (
    <FadeInWhenVisible delay={delay}>
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300" />
        <div className="relative bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-2xl mr-6">
              {number}
            </div>
            <h3 className="text-2xl font-bold text-white">{title}</h3>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed pl-24">{description}</p>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

// Enhanced Pricing Card Component
const PricingCard = ({
  plan,
  price,
  description,
  features,
  popular = false,
  delay = 0
}: {
  plan: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  delay?: number;
}) => {
  return (
    <FadeInWhenVisible delay={delay}>
      <div className={`relative group ${popular ? 'transform lg:scale-110 z-10' : ''}`}>
        {popular && (
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-md opacity-50 animate-pulse" />
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-purple-500/50">
                ⭐ MOST POPULAR
              </div>
            </div>
          </div>
        )}
        
        {/* Enhanced glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500 ${popular ? 'opacity-20' : ''}`} />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-300" />
        
        <div className={`relative bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 backdrop-blur-xl border-2 rounded-3xl p-8 transition-all duration-500 ${
          popular 
            ? 'border-purple-500/50 shadow-2xl shadow-purple-500/20' 
            : 'border-gray-800 hover:border-purple-500/30'
        } group-hover:shadow-2xl group-hover:shadow-purple-500/10`}>
          {/* Decorative gradient overlay */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-t-3xl ${popular ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300`} />
          
          <div className="text-center mb-8 relative z-10">
            <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">{plan}</h3>
            <div className="mb-4 flex items-baseline justify-center">
              <span className="text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent leading-none">
                {price}
              </span>
              <span className="text-gray-400 ml-2 text-lg">/month</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{description}</p>
          </div>
          
          <div className="space-y-3 mb-8 relative z-10">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-start group/feature"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center mr-3 mt-0.5 group-hover/feature:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/30">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-300 text-sm leading-relaxed group-hover/feature:text-white transition-colors duration-300">{feature}</span>
              </div>
            ))}
          </div>
          
          <Link
            href="/register"
            className={`relative block w-full text-center py-4 rounded-xl font-bold text-base transition-all duration-300 transform group-hover:scale-105 ${
              popular 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/30'
                : 'border-2 border-gray-700 hover:border-purple-500 hover:bg-gradient-to-r hover:from-purple-600/10 hover:to-pink-600/10 text-gray-300 hover:text-white'
            }`}
          >
            <span className="relative z-10">
              {popular ? 'Get Started Now' : 'Get Started'}
            </span>
            {popular && (
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
            )}
          </Link>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

// Task Preview Component
const TaskPreview = () => {
  const [activeTab, setActiveTab] = useState('todo');
  
  const tasks = {
    todo: [
      { id: 1, title: 'Design system updates', priority: 'high', tags: ['Design', 'System'] },
      { id: 2, title: 'Mobile app prototype', priority: 'medium', tags: ['Mobile', 'Design'] },
      { id: 3, title: 'User research analysis', priority: 'low', tags: ['Research'] },
    ],
    inProgress: [
      { id: 4, title: 'API integration', priority: 'high', tags: ['Backend', 'API'] },
      { id: 5, title: 'Dashboard redesign', priority: 'medium', tags: ['Frontend', 'Design'] },
    ],
    done: [
      { id: 6, title: 'Authentication setup', priority: 'high', tags: ['Security'] },
      { id: 7, title: 'Documentation', priority: 'low', tags: ['Docs'] },
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="relative bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 shadow-2xl">
      {/* Tab Navigation */}
      <div className="flex space-x-4 mb-6">
        {['todo', 'inProgress', 'done'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              activeTab === tab
                ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-white border border-purple-500/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            {tab === 'todo' ? 'To Do' : tab === 'inProgress' ? 'In Progress' : 'Done'}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks[activeTab as keyof typeof tasks].map((task) => (
          <div
            key={task.id}
            className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-purple-500/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center mr-3">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                </div>
                <span className="font-medium text-white">{task.title}</span>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {task.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-md bg-gray-700/50 text-gray-300 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-gray-900 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs"
                  >
                    {['JD', 'SM', 'AL'][i]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function HomePage() {
  const [session, setSession] = useState<any>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const currentSession = await clientAuth.getSession();
      setSession(currentSession);
    };

    checkSession();

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    await clientAuth.signOut();
    setSession(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white overflow-x-hidden">
      {/* Background elements */}
      <GridBackground />
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <GlowingOrb className="top-1/4 -left-32 w-96 h-96 bg-purple-500" />
        <GlowingOrb className="bottom-1/4 -right-32 w-96 h-96 bg-pink-500" />
        {[...Array(20)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} />
        ))}
      </div>

      {/* Enhanced Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gray-900/80 backdrop-blur-xl py-3 border-b border-gray-800/50' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                <span className="text-xl font-bold">T</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                TaskFlow
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {['Features', 'How It Works', 'Pricing', 'Testimonials'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                  className="px-6 py-2.5 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 font-medium"
                >
                  {item}
                </button>
              ))}
              {session ? (
                <div className="flex items-center space-x-4 ml-6">
                  <Link 
                    href="/tasks" 
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="px-6 py-2.5 border border-gray-700 hover:border-gray-600 rounded-lg font-medium transition-all duration-300"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4 ml-6">
                  <Link 
                    href="/login" 
                    className="px-6 py-2.5 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 font-medium"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </nav>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-gray-600 transition-all duration-300"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Enhanced Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-6 py-6 border-t border-gray-800/50 bg-gray-900/90 backdrop-blur-xl rounded-2xl">
              <div className="flex flex-col space-y-3">
                {['Features', 'How It Works', 'Pricing', 'Testimonials'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      scrollToSection(item.toLowerCase().replace(/\s+/g, '-'));
                      setMobileMenuOpen(false);
                    }}
                    className="px-4 py-3 text-left text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 font-medium"
                  >
                    {item}
                  </button>
                ))}
                {session ? (
                  <>
                    <Link 
                      href="/tasks" 
                      className="px-4 py-3 text-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        handleSignOut();
                        setMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 border border-gray-700 hover:border-gray-600 rounded-lg font-medium transition-all duration-300"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link 
                      href="/login" 
                      className="px-4 py-3 text-center text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-300 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="px-4 py-3 text-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Enhanced Hero Section with Task Preview */}
      <section className="relative min-h-screen flex items-center justify-center pt-24">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <FadeInWhenVisible>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse mr-2"></span>
              <span className="text-sm font-medium text-purple-400">Next-gen task management platform</span>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                Task Management
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Reimagined
              </span>
            </h1>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={200}>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Enterprise-grade task management with AI-powered intelligence, military-grade security, 
              and blazing-fast performance. Built for teams that move fast.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={300}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link
                href={session ? "/tasks" : "/register"}
                className="group relative px-10 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
              >
                <span className="relative z-10">
                  {session ? "Open Dashboard" : "Start Free Trial"}
                </span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
              </Link>
              <button
                onClick={() => scrollToSection('features')}
                className="px-10 py-4 rounded-xl border-2 border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 transition-all duration-300 font-semibold text-lg"
              >
                Explore Features
              </button>
            </div>
          </FadeInWhenVisible>

          {/* Interactive Task Preview */}
          <FadeInWhenVisible delay={400}>
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-3xl" />
              <div className="relative">
                <TaskPreview />
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Stats Section */}
      <FadeInWhenVisible>
        <section className="py-24 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Trusted by <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Industry Leaders</span>
              </h2>
              <p className="text-gray-400 text-xl">Powering productivity for teams worldwide</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatedCounter value={10000} label="Active Teams" />
              <AnimatedCounter value={500000} label="Tasks Managed" />
              <AnimatedCounter value={99.9} label="Platform Uptime" />
              <AnimatedCounter value={4.9} label="Customer Rating" />
            </div>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Features Section */}
      <section id="features" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built for <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Modern Teams</span>
              </h2>
              <p className="text-gray-400 text-xl">Everything you need to ship faster</p>
            </div>
          </FadeInWhenVisible>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "AI-Powered Intelligence",
                description: "Smart task sorting, priority suggestions, and workflow automation that learns from your team's patterns.",
                icon: "🚀"
              },
              {
                title: "Military-Grade Security",
                description: "End-to-end encryption, SOC2 compliance, and zero-knowledge architecture. Your data stays yours.",
                icon: "🔐"
              },
              {
                title: "Real-Time Collaboration",
                description: "Work together seamlessly with live updates, comments, and notifications that keep everyone in sync.",
                icon: "⚡"
              }
            ].map((feature, index) => (
              <FadeInWhenVisible key={index} delay={index * 100}>
                <FeatureCard {...feature} index={index} />
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Simple <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Workflow</span>
              </h2>
              <p className="text-gray-400 text-xl">Get started in minutes, not days</p>
            </div>
          </FadeInWhenVisible>

          <div className="space-y-8">
            <Step
              number="01"
              title="Create Your Workspace"
              description="Set up your team workspace in seconds with our intuitive onboarding."
              delay={0}
            />
            <Step
              number="02"
              title="Invite Your Team"
              description="Bring your team onboard with secure, role-based access control."
              delay={100}
            />
            <Step
              number="03"
              title="Start Shipping"
              description="Begin managing tasks with AI-powered assistance and real-time collaboration."
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* Enhanced Pricing Section */}
      <section id="pricing" className="py-32 relative z-10 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeInWhenVisible>
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
                <span className="text-sm font-medium text-purple-400">💰 Flexible Pricing</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                Simple, <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">Transparent</span> Pricing
              </h2>
              <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
                Choose the perfect plan for your team. All plans include a 14-day free trial with no credit card required.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 mb-16">
            <PricingCard
              plan="Starter"
              price="$29"
              description="Perfect for small teams getting started"
              features={[
                "Up to 5 team members",
                "Basic task management",
                "2GB storage",
                "Email support",
                "Basic analytics"
              ]}
              delay={0}
            />
            
            <PricingCard
              plan="Pro"
              price="$79"
              description="For growing teams with advanced needs"
              features={[
                "Up to 20 team members",
                "Advanced task management",
                "AI-powered insights",
                "Priority support",
                "Advanced analytics",
                "Custom workflows",
                "100GB storage"
              ]}
              popular={true}
              delay={100}
            />
            
            <PricingCard
              plan="Enterprise"
              price="$199"
              description="For large organizations"
              features={[
                "Unlimited team members",
                "Advanced security features",
                "Custom AI models",
                "24/7 phone support",
                "Dedicated account manager",
                "Unlimited storage",
                "SLA 99.9% uptime"
              ]}
              delay={200}
            />
          </div>

          <FadeInWhenVisible delay={300}>
            <div className="text-center">
              <div className="inline-flex items-center justify-center space-x-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl px-8 py-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold">14-Day Free Trial</div>
                    <div className="text-gray-400 text-sm">No credit card required</div>
                  </div>
                </div>
                <div className="h-12 w-px bg-gray-700" />
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold">Cancel Anytime</div>
                    <div className="text-gray-400 text-sm">No long-term commitment</div>
                  </div>
                </div>
                <div className="h-12 w-px bg-gray-700" />
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold">Upgrade Anytime</div>
                    <div className="text-gray-400 text-sm">Change plans instantly</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Loved by <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Teams Worldwide</span>
              </h2>
              <p className="text-gray-400 text-xl">Join thousands of teams transforming their workflow</p>
            </div>
          </FadeInWhenVisible>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "TaskFlow has transformed how our engineering team collaborates. We're shipping features 40% faster.",
                name: "Alex Morgan",
                role: "CTO, TechScale"
              },
              {
                quote: "The AI-powered prioritization alone saved us 15 hours per week in planning meetings.",
                name: "Samantha Lee",
                role: "Product Lead, InnovateCo"
              },
              {
                quote: "Enterprise-grade security with consumer-grade simplicity. A rare combination.",
                name: "David Chen",
                role: "Security Officer, Fortune 500"
              }
            ].map((testimonial, index) => (
              <FadeInWhenVisible key={index} delay={index * 100}>
                <TestimonialCard {...testimonial} />
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <FadeInWhenVisible>
        <section className="py-24 relative z-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-4xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-12 md:p-16">
                <div className="text-center">
                  <h2 className="text-4xl md:text-5xl font-bold mb-8">
                    Ready to <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Transform</span> Your Workflow?
                  </h2>
                  <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                    Join 10,000+ teams that have transformed their productivity with TaskFlow
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link
                      href={session ? "/tasks" : "/register"}
                      className="group relative px-12 py-5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
                    >
                      <span className="relative z-10">
                        {session ? "Open Dashboard" : "Start Free Trial"}
                      </span>
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
                    </Link>
                    <div className="text-gray-500 text-sm font-medium">
                      No credit card required • 14-day free trial • Cancel anytime
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Enhanced Modern Footer */}
      <footer className="relative z-10 border-t border-gray-800/30 bg-gradient-to-b from-transparent via-gray-950/50 to-black/50">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-30" />
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">T</span>
                  </div>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  TaskFlow
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                The modern task management platform for teams that build the future.
              </p>
              <div className="flex space-x-4">
                {[
                  { name: 'Twitter', icon: '𝕏', color: 'hover:text-blue-400' },
                  { name: 'LinkedIn', icon: 'in', color: 'hover:text-blue-500' },
                  { name: 'GitHub', icon: '⚡', color: 'hover:text-gray-300' },
                  { name: 'Discord', icon: '💬', color: 'hover:text-indigo-400' }
                ].map((platform) => (
                  <a
                    key={platform.name}
                    href="#"
                    className={`w-10 h-10 rounded-lg border border-gray-800 flex items-center justify-center text-gray-500 ${platform.color} hover:border-gray-700 hover:bg-gray-800/30 transition-all duration-300 group backdrop-blur-sm`}
                    title={platform.name}
                  >
                    <span className="group-hover:scale-110 transition-transform duration-300 text-sm font-medium">
                      {platform.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Product</h3>
              <ul className="space-y-3">
                {['Features', 'Pricing', 'Security', 'Roadmap'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-sm group flex items-center"
                    >
                      {link}
                      <svg className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Company</h3>
              <ul className="space-y-3">
                {['About Us', 'Blog', 'Careers', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-300 text-sm group flex items-center"
                    >
                      {link}
                      <svg className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                Stay updated with the latest features and updates.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const email = formData.get('email') as string;
                  if (email) {
                    toast.success('🎉 Successfully subscribed! We\'ll keep you updated.', {
                      duration: 4000,
                      style: {
                        background: '#1f2937',
                        color: '#fff',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                      },
                    });
                    e.currentTarget.reset();
                  } else {
                    toast.error('Please enter a valid email address', {
                      duration: 3000,
                      style: {
                        background: '#1f2937',
                        color: '#fff',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                      },
                    });
                  }
                }}
                className="space-y-3"
              >
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    className="relative w-full bg-gray-900/50 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="group relative w-full py-3 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 font-semibold text-sm transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Subscribe
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800/30 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-500 text-sm">
                © {new Date().getFullYear()} TaskFlow. All rights reserved.
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400 text-sm">
                <a href="mailto:hello@taskflow.com" className="hover:text-white transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hello@taskflow.com
                </a>
                <a href="tel:+15551234567" className="hover:text-white transition-colors duration-300 flex items-center group">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +1 (555) 123-4567
                </a>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  San Francisco, CA
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Provider */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1f2937',
            color: '#fff',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -20px) rotate(3deg); }
          66% { transform: translate(-20px, 20px) rotate(-3deg); }
        }
        
        @keyframes particle {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(100px); opacity: 0; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-particle {
          animation: particle linear infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0f0f0f;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }
      `}</style>
    </div>
  );
}