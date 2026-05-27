import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Bot,
  Crosshair,
  BarChart,
  FileText,
  Zap,
  CheckCircle2,
  Menu,
  ChevronRight,
  MonitorSmartphone,
} from "lucide-react";
import { useRef } from "react";

const Home = () => {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#ff2b2b]/30">
      {/* Floating Header */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff2b2b] to-[#3b0a0a] flex items-center justify-center glow-red">
            <span className="text-white font-black text-xl">H</span>
          </div>
          <span className="text-2xl font-black tracking-wider">
            Hire<span className="text-[#ff2b2b]">Craft</span>
          </span>
        </div>
        <div className="flex gap-4 items-center">
          <Link to="/app" className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors font-medium">
            Login
          </Link>
          <Link to="/app?state=register" className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff2b2b] to-[#3b0a0a] hover:opacity-90 glow-red transition-all font-medium font-black">
            Start Building
          </Link>
          <button className="p-3 bg-white/10 rounded-full backdrop-blur-md md:hidden">
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#ff2b2b]/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#3b0a0a]/40 rounded-full blur-[150px]" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff2b2b]/30 bg-[#ff2b2b]/5 backdrop-blur-sm text-[#ff2b2b] text-sm font-medium mb-8"
          >
            <Sparkles size={16} />
            <span>AI-Powered Resume OS v2.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] max-w-5xl mx-auto"
          >
            Build Resumes That{" "}
            <span className="text-gradient-red block mt-2">Outsmart ATS Systems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
          >
            An AI-native career platform that generates, analyzes, and optimizes your resume for maximum impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link to="/app?state=register" className="px-8 py-4 rounded-full bg-gradient-to-r from-[#ff2b2b] to-[#8b0000] text-lg font-black tracking-wide glow-red-hover transition-all hover:scale-105 flex items-center gap-2">
              START BUILDING FOR FREE <ChevronRight size={20} />
            </Link>
            <button className="px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-lg font-bold backdrop-blur-md transition-all flex items-center gap-2">
              <MonitorSmartphone size={20} /> WATCH DEMO
            </button>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Powered by <span className="text-[#ff2b2b]">Neural Intelligence</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Everything you need to bypass filters and land the interview.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Bot, title: "AI Resume Builder", desc: "Generate professional copy from scratch using advanced LLMs." },
              { icon: Crosshair, title: "ATS Job Matcher", desc: "Compare your resume against job descriptions instantly." },
              { icon: Zap, title: "AI Enhancement", desc: "Rewrite weak bullet points into high-impact achievements." },
              { icon: BarChart, title: "Resume Analyzer", desc: "Get actionable scores and deep insights." },
              { icon: FileText, title: "Dynamic Preview", desc: "See your changes render in real-time with cinematic UI." },
              { icon: CheckCircle2, title: "Smart Keywords", desc: "Auto-suggest missing keywords that recruiters search for." },
            ].map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-card p-8 rounded-3xl border border-white/5 hover:border-[#ff2b2b]/30 group transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#ff2b2b]/0 to-[#ff2b2b]/0 group-hover:from-[#ff2b2b]/5 group-hover:to-transparent transition-colors duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-center mb-6 group-hover:glow-red group-hover:border-[#ff2b2b]/50 transition-all duration-500">
                  <feat.icon className="text-gray-400 group-hover:text-[#ff2b2b]" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feat.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ATS Matcher Section */}
      <section className="py-32 bg-black relative border-y border-white/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3b0a0a]/30 blur-[150px]" />
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-black mb-6 leading-tight">Beat the <span className="text-[#ff2b2b]">Algorithm</span>.</h2>
            <p className="text-gray-400 text-xl mb-8 leading-relaxed">
              Don't guess what recruiters want. Our ATS Matcher simulates actual parsing systems, highlighting missing keywords and scoring your match probability before you apply.
            </p>
            <ul className="space-y-4">
              {["Real-time keyword extraction", "Formatting compliance checks", "Readability and sentiment scoring"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-medium text-gray-300">
                  <div className="w-6 h-6 rounded-full bg-[#ff2b2b]/20 flex items-center justify-center text-[#ff2b2b]">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-2xl p-6 border border-[#ff2b2b]/20 glow-red"
              style={{ perspective: 1000 }}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs text-gray-500">ATS_SCAN_SIMULATION_v2.1</div>
              </div>
              <div className="space-y-6">
                <div className="flex items-end gap-6">
                  <div className="w-32 h-32 rounded-full border-[8px] border-[#3b0a0a] flex items-center justify-center relative">
                    <div className="absolute inset-0 rounded-full border-[8px] border-[#ff2b2b] border-t-transparent border-r-transparent transform rotate-45" />
                    <div className="text-center">
                      <div className="text-4xl font-black text-white">87<span className="text-lg text-gray-500">%</span></div>
                      <div className="text-xs text-[#ff2b2b]">MATCH</div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="h-2 bg-black rounded-full overflow-hidden">
                      <div className="h-full w-[90%] bg-green-500" />
                    </div>
                    <div className="text-sm flex justify-between"><span className="text-gray-400">Formatting</span><span className="text-green-500">90%</span></div>
                    <div className="h-2 bg-black rounded-full overflow-hidden">
                      <div className="h-full w-[80%] bg-[#ff2b2b]" />
                    </div>
                    <div className="text-sm flex justify-between"><span className="text-gray-400">Keywords</span><span className="text-[#ff2b2b]">80%</span></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Workflow Section */}
      <section className="py-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-20">The <span className="text-[#ff2b2b]">Workflow</span></h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-0 relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-[#ff2b2b]/50 to-transparent -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Upload / Start", icon: FileText },
              { step: "02", title: "AI Analysis", icon: Bot },
              { step: "03", title: "Optimize", icon: Zap },
              { step: "04", title: "Export", icon: Crosshair },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative z-10 flex flex-col items-center flex-1"
              >
                <div className="w-20 h-20 rounded-full bg-black border-2 border-[#ff2b2b]/30 flex items-center justify-center text-2xl font-black text-[#ff2b2b] mb-4 glow-red">
                  <s.icon size={32} />
                </div>
                <div className="text-[#ff2b2b] text-sm font-bold tracking-widest mb-2">STEP {s.step}</div>
                <h3 className="text-xl font-bold">{s.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center text-gray-500">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="font-black text-xl tracking-wider text-white mb-4 md:mb-0">
            Hire<span className="text-[#ff2b2b]">Craft</span>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} HireCraft AI OS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
