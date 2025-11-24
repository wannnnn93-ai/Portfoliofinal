import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Globe, Plus, Minus, X, ChevronLeft, Calendar, Building, User, MessageCircle, Send, Loader2, Sparkles } from 'lucide-react';

// --- Shared Data ---
// Default placeholders for other projects to ensure they have detail images
const defaultDetailImages = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2670&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550063873-ab792950096b?q=80&w=2670&auto=format&fit=crop"
];

// --- Content Data ---

const content = {
  en: {
    nav: { work: "Work", about: "About", contact: "Contact", back: "Back", all: "All Projects" },
    hero: {
      role: "Product Designer & AIoT Specialist",
      status: "Based in Wuhan • Available for remote",
      scroll: "Scroll to Explore"
    },
    projects: [
      {
        id: 1,
        title: "XiaoAi Assistant 5.0",
        category: "Voice AI",
        date: "2019 - Present",
        company: "Xiaomi",
        role: "Lead Designer",
        image: "https://i.postimg.cc/Mp9wvRgR/xiao-ai1.png",
        desc: "Redesigned the entire voice interaction paradigm for Xiaomi's ecosystem.",
        detailImages: [
            "https://i.postimg.cc/Mp9wvRgR/xiao-ai1.png",
            "https://i.postimg.cc/GtPwrskC/xiao-ai2.png",
            "https://i.postimg.cc/15HhjwmD/xiao-ai3.png",
            "https://i.postimg.cc/057q7hh4/xiao-ai4.png",
            "https://i.postimg.cc/13jdkKLX/xiao-ai5.png",
            "https://i.postimg.cc/zXq4KvCt/xiao-ai6.png",
            "https://i.postimg.cc/y8bGMTwD/xiao-ai7.png",
            "https://i.postimg.cc/nhPWy16v/xiao-ai8.png",
            "https://i.postimg.cc/76gQTrbQ/xiao-ai9.png",
            "https://i.postimg.cc/ZnH7VP8r/xiao-ai10.png",
            "https://i.postimg.cc/Wz8WXmGh/xiao-ai11.png",
            "https://i.postimg.cc/8cNXRX6c/xiao-ai12.png"
        ],
        details: {
            overview: "XiaoAi is the core voice interaction gateway for Xiaomi's ecosystem. This project (Version 5.0) aimed to transform it from a passive tool into a proactive, emotionally intelligent companion, covering full-scenario interaction standards across phones, speakers, and TVs.",
            challenge: "Ensuring visual consistency across diverse hardware (Foldables, Pads, IoT) while humanizing the AI experience to make it feel less robotic and more engaging.",
            solution: "We introduced an 'Emotional Engine' that adapts UI colors and fluid motions based on conversation context. We also established a modular design system for seamless cross-device adaptation and redesigned key features like the 'Voice Store' to boost personalization."
        }
      },
      {
        id: 2,
        title: "XiaoAi Design System",
        category: "Design System",
        date: "2020",
        company: "Xiaomi",
        role: "System Designer",
        image: "https://i.postimg.cc/hjvxm9Cv/xiao-ai-zu-jian-ku1.png", // Updated Cover
        desc: "Building a scalable UI component library for the XiaoAi ecosystem.",
        detailImages: [
            "https://i.postimg.cc/hjvxm9Cv/xiao-ai-zu-jian-ku1.png",
            "https://i.postimg.cc/Tw1mbrkh/xiao-ai-zu-jian-ku2.png",
            "https://i.postimg.cc/4dytcz8h/xiao-ai-zu-jian-ku3.png",
            "https://i.postimg.cc/MTLBmv41/xiao-ai-zu-jian-ku4.png",
            "https://i.postimg.cc/Y9PFzhVf/xiao-ai-zu-jian-ku5.png",
            "https://i.postimg.cc/LXWP3n7k/xiao-ai-zu-jian-ku6.png",
            "https://i.postimg.cc/50rzS6Gr/xiao-ai-zu-jian-ku7.png"
        ],
        details: {
            overview: "As the XiaoAi ecosystem expanded, visual inconsistency became a bottleneck. This project focused on building a centralized design system to unify the user interface across all XiaoAi-related applications.",
            challenge: "Dealing with legacy technical debt and diverse requirements from different vertical business units (e.g., Music, Alarm, Smart Home control).",
            solution: "We established the 'XiaoAi UI' component library, defining atomic design rules for colors, typography, and spacing. This significantly reduced design-to-development handover time and ensured a cohesive brand experience."
        }
      },
      {
        id: 3,
        title: "Blender 3D Practice",
        category: "3D Design",
        date: "Ongoing",
        company: "Personal",
        role: "3D Artist",
        image: "https://i.postimg.cc/hvwHnbYQ/blender1.png", // Updated Cover
        desc: "A collection of daily 3D modeling and rendering exercises.",
        detailImages: [
            "https://i.postimg.cc/hvwHnbYQ/blender1.png",
            "https://i.postimg.cc/qB5f247v/blender2.png",
            "https://i.postimg.cc/FFBt0NHM/blender3.png",
            "https://i.postimg.cc/RCDrw40V/blender4.png",
            "https://i.postimg.cc/J4DfqvyZ/blender5.png",
            "https://i.postimg.cc/sDQkcqBc/blender6.png",
            "https://i.postimg.cc/sDkt0mSK/blender7.png",
            "https://i.postimg.cc/65kD1cRM/blender8.png",
            "https://i.postimg.cc/5NhZkgvG/blender9.png",
            "https://i.postimg.cc/Kv6dsfBy/blender10.png",
            "https://i.postimg.cc/3w7z3wtv/blender11.png",
            "https://i.postimg.cc/3x2PMGFm/blender12.png",
            "https://i.postimg.cc/g0d1G0g6/blender13.png",
            "https://i.postimg.cc/FKmwhKTc/blender14.png",
            "https://i.postimg.cc/9fVscfLB/blender15.png"
        ],
        details: {
             overview: "This is a personal project dedicated to improving my 3D design skills using Blender. It serves as a creative playground to explore form, light, texture, and composition outside of my regular UI/UX work.",
             challenge: "Mastering the complex workflows of 3D modeling, texturing, lighting, and rendering to create visually compelling and realistic or stylized scenes.",
             solution: "Through consistent daily practice, I experiment with various techniques, from hard-surface modeling to organic sculpting and procedural material creation. This ongoing exercise enhances my spatial awareness and visual design capabilities."
        }
      },
      {
        id: 4,
        title: "Seven-Leaf Platform",
        category: "Web Platform",
        date: "2021",
        company: "Seven-Leaf",
        role: "Lead Designer",
        image: "https://i.postimg.cc/tgKYnqbk/1.png", 
        desc: "A secure and professional digital asset consignment and trading platform.",
        detailImages: [
            "https://i.postimg.cc/tgKYnqbk/1.png",
            "https://i.postimg.cc/vmJcxYMH/2.png",
            "https://i.postimg.cc/JhfGHrmR/3.png",
            "https://i.postimg.cc/8C2jfpG9/4.png",
            "https://i.postimg.cc/0NTbKkxy/5.png",
            "https://i.postimg.cc/MT1XyCKJ/6.png",
            "https://i.postimg.cc/rm5zSBF0/7.png",
            "https://i.postimg.cc/DZ1mq9yL/8.png"
        ],
        details: {
            overview: "Seven-Leaf is a specialized third-party platform for virtual asset transactions. The goal was to establish a secure, transparent, and easy-to-use trading process.",
            challenge: "Reducing cognitive load during complex account transfer and fund escrow processes while visually communicating 'security and reliability'.",
            solution: "We reconstructed the visual experience of the entire transaction link, using a blue-gold color scheme to emphasize financial security. We designed visualized transaction progress bars and instant verification reports to make every transaction clear."
        }
      }
    ],
    about: {
      intro: "I bridge the gap between complex technology and human intuition. With 6 years at industry giants like Xiaomi and Douyu, I don't just design screens; I design systems.",
      exp: [
        { company: "Xiaomi", role: "Senior UI Designer", year: "2019 - Present" },
        { company: "Douyu", role: "UI Designer", year: "2018 - 2019" },
        { company: "Himalaya", role: "UI Designer", year: "2017 - 2018" },
      ]
    }
  }
};

// --- Resume Context for AI ---
// Condensed plain text version of the resume for the AI System Prompt
const RESUME_CONTEXT = `
Role: Wan Zhigang (万志刚) - Senior UI Designer.
Experience: 6 years.
Contact: 17601347949, 17601347949@163.com.
Education: Jianghan University, Bachelor of Product Design (2012-2016).

Key Strengths:
1. Ability to independently lead large-scale design projects and drive iterations.
2. Strong team awareness, driving team efficiency improvements.
3. Extensive experience from PC to Mobile, Pad, and Smart Hardware (AIoT), highly adaptable.
4. Understanding of frontend HTML/CSS concepts, product thinking, facilitating downstream collaboration.
5. Design-driven product experience, initiating revamps and feature innovations.
6. Promoted once at Xiaomi and awarded "Employee of the Year".

Work History:
1. Xiaomi Technology (Wuhan) Co., Ltd. (2019.01 - Present) - Senior UI Designer
   - Responsible for XiaoAi AI domain design & experience, establishing design norms for smart hardware.
   - Responsible for XiaoAi Lite App, ensuring experience consistency on 3rd party Android & iOS devices.
   - Designed for internal "Tech Circle" project, led mobile app revamp.
   - Contributed to XiaoAi 5.0 key features (Voice Store, AI Call).
   - Pad & Foldable screen adaptation and specification.

2. Wuhan Douyu Network Technology Co., Ltd. (2018.10 - 2018.12) - UI Designer
   - Early exploration of voice streaming projects.
   - Operational landing page design.
   - Douyu Lite App UI design.
   - Streamer Mini-program UI design.

3. Shanghai Zendai Himalaya Network Technology Co., Ltd. (2017.11 - 2018.10) - UI Designer
   - Smart hardware product line UI.
   - Independently led Xiaoya Assistant App UX/UI.
   - Himalaya Main App feature design.

4. Shanghai XingAi Network Technology Co., Ltd. (2017.02 - 2017.10) - UI Designer
   - Mobile & Web UI iteration.
   - Global Iconography control.
   - UX flow optimization.
   - UI Guideline creation.
`;

// --- Components ---

const NoiseOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-[5] opacity-[0.06] mix-blend-overlay"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }}
  />
);

const MagneticButton = ({ children, className = "", onClick }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.2); // Magnetic strength
    y.set(middleY * 0.2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex justify-center items-center hover-trigger ${className}`}
    >
      {children}
    </motion.button>
  );
};

const Cursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setHovering(!!target.closest('.hover-trigger'));
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: mousePos.x - 8,
        y: mousePos.y - 8,
        scale: hovering ? 4 : 1,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    />
  );
};

const Menu = ({ lang, setLang, view, setView }) => {
  const t = content[lang].nav;
  const isHome = view === 'home';

  return (
    <nav className="fixed top-0 left-0 right-0 p-6 md:p-10 flex justify-between items-start z-50 mix-blend-difference text-white pointer-events-none">
      <div className="pointer-events-auto">
        <button onClick={() => setView('home')} className="font-bold text-xl tracking-tighter block hover-trigger text-left">WZ®</button>
        <span className="text-xs font-mono opacity-60 mt-1 block">UI/UX ARCHIVE</span>
      </div>
      
      <div className="flex gap-8 pointer-events-auto items-center">
        {!isHome ? (
             <button 
             onClick={() => setView('home')}
             className="hidden md:flex gap-2 items-center text-sm font-medium hover:opacity-50 transition-opacity hover-trigger"
           >
             <ChevronLeft size={16} />
             {t.back}
           </button>
        ) : (
            <div className="hidden md:flex gap-6 text-sm font-medium">
            {['work', 'about', 'contact'].map((key) => (
                <a key={key} href={`#${key}`} className="hover:opacity-50 transition-opacity hover-trigger capitalize">{content[lang].nav[key]}</a>
            ))}
            </div>
        )}
       
        <button 
          onClick={() => setLang(prev => prev === 'en' ? 'zh' : 'en')}
          className="text-xs font-bold border border-white/30 px-3 py-1 rounded-full hover:bg-white hover:text-black transition-colors hover-trigger"
        >
          {lang.toUpperCase()}
        </button>
      </div>
    </nav>
  );
};

// --- AI Chatbot Component ---

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: "Hi, I'm AI Wan Zhigang. Ask me anything about my design experience!" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
        const apiKey = ""; // API Key is provided by environment
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
        
        const systemPrompt = `You are Wan Zhigang (万志刚), a Senior UI Designer with 6 years of experience. 
        You are currently talking to a recruiter or a potential client on your portfolio website.
        Your goal is to answer questions about your professional background using the following resume context.
        
        RESUME CONTEXT:
        ${RESUME_CONTEXT}
        
        INSTRUCTIONS:
        - Answer in the first person ("I", "my").
        - Be professional, humble, and passionate.
        - Keep answers concise and relevant.
        - If asked about something not in the resume, politely say you don't have that info handy but are open to discussing it.
        - Respond in the same language as the user (Chinese or English).
        `;

        const payload = {
            contents: [
                {
                    parts: [{ text: systemPrompt + "\n\nUser Question: " + userMessage }]
                }
            ]
        };

        // Retry logic with exponential backoff
        const fetchWithRetry = async (retries = 3, delay = 1000) => {
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                return await response.json();
            } catch (err) {
                if (retries > 0) {
                    await new Promise(res => setTimeout(res, delay));
                    return fetchWithRetry(retries - 1, delay * 2);
                } else {
                    throw err;
                }
            }
        };

        const data = await fetchWithRetry();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I'm having trouble connecting right now. Please try again later.";

        setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);

    } catch (error) {
        console.error("AI Error:", error);
        setMessages(prev => [...prev, { role: 'ai', text: "Connection error. Please check your network." }]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleSend();
      }
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end pointer-events-auto">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-80 md:w-96 h-[500px] bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <Sparkles size={14} className="text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-sm text-white">Wan Zhigang (AI)</h3>
                    <p className="text-[10px] text-green-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/> Online
                    </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-md hover-trigger">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-sm' 
                      : 'bg-white/10 text-gray-200 rounded-bl-sm border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-3 rounded-2xl rounded-bl-sm flex gap-2 items-center">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="flex gap-2 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about my experience..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors hover-trigger"
                />
                <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 disabled:opacity-50 disabled:hover:bg-white/10 transition-colors hover-trigger"
                >
                    {isLoading ? <Loader2 size={16} className="animate-spin"/> : <Send size={16} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-white text-black shadow-lg shadow-blue-900/20 flex items-center justify-center hover-trigger z-50"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
};

// --- Main Sections ---

const Hero = ({ lang }) => {
  const t = content[lang].hero;
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-10 pt-20 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20"
      >
        <div className="flex items-center gap-3 mb-8 opacity-60">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
          <span className="text-sm font-mono uppercase tracking-widest">{t.status}</span>
        </div>

        <h1 className="text-[13vw] leading-[0.8] font-black tracking-tighter text-white/20 select-none">
          WAN
        </h1>
        <h1 className="text-[13vw] leading-[0.8] font-black tracking-tighter text-white select-none flex items-center gap-4 md:gap-8">
          ZHIGANG
        </h1>

        <div className="md:flex justify-between items-end mt-12 md:mt-20">
          <p className="text-xl md:text-2xl max-w-lg font-light text-gray-300 leading-relaxed">
            {t.role}
          </p>
          <div className="hidden md:flex items-center gap-2 text-sm opacity-50 animate-bounce">
            <ArrowRight className="rotate-90" size={16} />
            {t.scroll}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const ProjectList = ({ lang, setView, setCurrentProject }) => {
  const [activeProject, setActiveProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const t = content[lang];

  const handleMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleProjectClick = (project) => {
      setCurrentProject(project);
      setView('detail');
  };

  return (
    <section id="work" className="py-32 px-6 md:px-10 relative" onMouseMove={handleMove}>
      {/* Floating Image Reveal */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[500px] rounded-2xl pointer-events-none overflow-hidden z-20 hidden md:block mix-blend-normal shadow-2xl"
        animate={{
          x: cursorPos.x + 20,
          y: cursorPos.y - 250,
          opacity: activeProject ? 1 : 0,
          scale: activeProject ? 1 : 0.8,
          rotate: activeProject ? -5 : 0,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        {activeProject && (
          <img 
            src={content[lang].projects.find(p => p.id === activeProject)?.image} 
            className="w-full h-full object-cover"
            alt="Project Preview"
          />
        )}
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-20 border-b border-white/10 pb-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500">Selected Works (04)</h2>
          <ArrowRight className="text-gray-500 rotate-45" />
        </div>

        <div className="space-y-0">
          {t.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
              onClick={() => handleProjectClick(project)}
              className="group relative py-12 border-b border-white/10 hover-trigger cursor-pointer flex flex-col md:flex-row md:items-baseline justify-between gap-4 transition-colors hover:bg-white/5 px-4 md:px-8 -mx-4 md:-mx-8 rounded-lg"
            >
              <div>
                 <h3 className="text-4xl md:text-6xl font-bold text-gray-400 group-hover:text-white transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="md:hidden text-gray-400 mt-2 text-sm">{project.desc}</p>
              </div>
             
              <div className="flex items-center gap-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span className="text-sm font-mono text-gray-400">{project.category}</span>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white text-black">
                   <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button - Added Back */}
        <div className="mt-24 flex justify-center">
            <MagneticButton 
                onClick={() => setView('archive')}
                className="group px-8 py-4 rounded-full bg-white text-black font-bold text-sm uppercase tracking-wider hover:bg-gray-200 transition-all flex items-center gap-2"
            >
                <span>{content[lang].nav.all}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </MagneticButton>
        </div>
        
      </div>
    </section>
  );
};

const Experience = ({ lang }) => {
  const t = content[lang].about;
  return (
    <section id="about" className="py-32 px-6 md:px-10 bg-[#080808]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8">Biography</h2>
          <p className="text-2xl md:text-3xl leading-relaxed font-light text-gray-200">
            {t.intro}
          </p>
          <div className="mt-12">
              <a href="#" className="inline-flex items-center gap-2 text-sm border-b border-white/30 pb-1 hover:border-white transition-colors hover-trigger">
                  <Download size={14}/> Download Resume / CV
              </a>
          </div>
        </div>

        <div className="md:col-span-1 md:col-start-7 border-l border-white/10 hidden md:block" />

        <div className="md:col-span-5 space-y-12">
           <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 mb-8">Experience</h2>
           {t.exp.map((job, i) => (
             <div key={i} className="group hover-trigger">
                <div className="flex justify-between items-baseline mb-2">
                   <h4 className="text-xl font-medium text-white">{job.company}</h4>
                   <span className="text-xs font-mono text-gray-500">{job.year}</span>
                </div>
                <div className="text-gray-400">{job.role}</div>
                <div className="h-[1px] w-full bg-white/10 mt-6 group-hover:bg-white/30 transition-colors" />
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }) => {
    const t = content[lang].nav;
    return (
        <footer id="contact" className="py-20 px-6 md:px-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-end">
            <div>
                <div className="text-[10vw] font-black text-white leading-none -ml-1 select-none hover-trigger hover:text-gray-300 transition-colors cursor-pointer">
                    HELLO.
                </div>
                <a href="mailto:17601347949@163.com" className="text-xl text-gray-400 hover:text-white mt-4 block hover-trigger">
                    17601347949@163.com
                </a>
            </div>
            <div className="flex gap-6 mt-10 md:mt-0 text-sm text-gray-500 font-mono">
                <span className="hover:text-white cursor-pointer hover-trigger">WECHAT</span>
                <span className="hover:text-white cursor-pointer hover-trigger">LINKEDIN</span>
                <span className="hover:text-white cursor-pointer hover-trigger">BEHANCE</span>
            </div>
        </footer>
    )
}

// --- New Views ---

const ArchiveView = ({ lang, setView, setCurrentProject }) => {
    const t = content[lang];
    
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-32 px-6 md:px-10 min-h-screen"
        >
            <div className="max-w-7xl mx-auto">
                <h1 className="text-6xl md:text-8xl font-black text-white mb-20 tracking-tighter">
                    {content[lang].nav.all}
                </h1>

                <div className="grid md:grid-cols-2 gap-10 pb-20">
                    {t.projects.map((project) => (
                        <div 
                            key={project.id} 
                            onClick={() => { setCurrentProject(project); setView('detail'); }}
                            className="group hover-trigger cursor-pointer"
                        >
                            <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 relative">
                                <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="flex justify-between items-start border-t border-white/20 pt-4">
                                <div>
                                    <div className="text-xs font-mono text-gray-500 mb-1">{project.category} — {project.date}</div>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-gray-300 transition-colors">{project.title}</h3>
                                </div>
                                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

const ProjectDetailView = ({ lang, project, setView }) => {
    if (!project) return null;

    // Use project-specific detail images or fallback to defaults
    const imagesToDisplay = project.detailImages || defaultDetailImages;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="pt-32 px-6 md:px-10 min-h-screen pb-20"
        >
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex flex-wrap gap-6 text-sm font-mono text-gray-400 mb-6 uppercase tracking-wider border-b border-white/10 pb-6">
                        <div className="flex items-center gap-2"><Calendar size={14}/> {project.date}</div>
                        <div className="flex items-center gap-2"><Building size={14}/> {project.company}</div>
                        <div className="flex items-center gap-2"><User size={14}/> {project.role}</div>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        {project.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl">
                        {project.desc}
                    </p>
                </div>

                {/* Main Image */}
                <div className="w-full aspect-[16/9] rounded-lg overflow-hidden mb-20 bg-gray-900">
                     <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>

                {/* Details Content */}
                <div className="grid md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <h3 className="text-xs font-mono uppercase text-gray-500 tracking-widest mb-6 sticky top-32">Project Overview</h3>
                    </div>
                    <div className="md:col-span-8 space-y-12 text-lg text-gray-300 leading-relaxed font-light">
                        <div>
                            <h4 className="text-white font-bold mb-4 text-xl">The Context</h4>
                            <p>{project.details.overview}</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 text-xl">The Challenge</h4>
                            <p>{project.details.challenge}</p>
                        </div>
                         <div>
                            <h4 className="text-white font-bold mb-4 text-xl">The Solution</h4>
                            <p>{project.details.solution}</p>
                        </div>
                    </div>
                </div>
                
                {/* Visual Gallery - Vertical Stack - Centered and Full Width */}
                <div className="space-y-12 mt-24 w-full max-w-4xl mx-auto">
                        {imagesToDisplay.map((imgUrl, idx) => (
                        <div key={idx} className="w-full rounded-sm overflow-hidden bg-gray-900 shadow-2xl">
                            <img 
                                src={imgUrl} 
                                alt={`Detail Shot ${idx + 1}`} 
                                className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-700 opacity-90 hover:opacity-100" 
                            />
                        </div>
                        ))}
                </div>
                
                <div className="mt-32 border-t border-white/10 pt-12 flex justify-center">
                    <MagneticButton onClick={() => setView('archive')} className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
                        Next Project
                    </MagneticButton>
                </div>
            </div>
        </motion.div>
    )
}


// --- Main ---

const Portfolio_V3 = () => {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('home'); // 'home', 'archive', 'detail'
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="bg-[#030303] min-h-screen text-white font-sans selection:bg-white selection:text-black overflow-x-hidden cursor-none">
      <Cursor />
      <NoiseOverlay />
      
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-20%] w-[80vw] h-[80vw] bg-blue-900/10 rounded-full blur-[150px] animate-pulse mix-blend-screen"/>
          <div className="absolute bottom-[-20%] right-[-20%] w-[60vw] h-[60vw] bg-purple-900/10 rounded-full blur-[120px] animate-pulse mix-blend-screen" style={{animationDelay: '2s'}}/>
      </div>

      <Menu lang={lang} setLang={setLang} view={view} setView={setView} />
      
      <AnimatePresence mode="wait">
        {view === 'home' && (
            <motion.main 
                key="home"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="relative z-10"
            >
                <Hero lang={lang} />
                <ProjectList lang={lang} setView={setView} setCurrentProject={setCurrentProject} />
                <Experience lang={lang} />
                <Footer lang={lang} />
            </motion.main>
        )}
        
        {view === 'archive' && (
            <ArchiveView key="archive" lang={lang} setView={setView} setCurrentProject={setCurrentProject} />
        )}

        {view === 'detail' && (
             <ProjectDetailView key="detail" lang={lang} project={currentProject} setView={setView} />
        )}
      </AnimatePresence>

      {/* AI Chatbot Overlay */}
      <AIChatbot />
    </div>
  );
};

export default Portfolio_V3;