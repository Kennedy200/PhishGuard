import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Brain } from 'lucide-react';

const About = () => {
  const features = [
    {
      title: "Real-time AI Analysis",
      desc: "Our models evaluate URL structures in milliseconds.",
      icon: <Zap className="text-blue-600" size={18} />
    },
    {
      title: "Zero-Day Protection",
      desc: "Identify threats before they appear on blacklists.",
      icon: <Brain className="text-blue-600" size={18} />
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden -mt-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Left Side: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 order-2 lg:order-1"
          >
            <h4 className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm mb-6">
              Our Core Mission
            </h4>
            
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              We mean it when we say <br />
              <span className="text-blue-600">"Your One Secure Solution"</span>
            </h2>
            
            <p className="text-slate-500 text-lg md:text-xl leading-relaxed mb-10 font-medium max-w-xl">
              At PhishGuard, we’ve got the perfect AI-driven solutions to meet your 
              security needs, whether you’re seeking personal protection, 
              business intelligence, or corporate-wide defense.
            </p>

            {/* Feature Highlights */}
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              {features.map((item, i) => (
                <div key={i} className="group cursor-default">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: The "Sterling" Styled Image Layer */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative order-1 lg:order-2 w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[9/12] w-full max-w-[400px] mx-auto lg:ml-auto">
              
              {/* Background Layer (The Styled Blue Shape) */}
              <div 
                className="absolute inset-0 bg-blue-600 translate-x-[-15%] translate-y-[5%] rounded-3xl"
                style={{ 
                    clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)" 
                }}
              />

              {/* Foreground Image Layer */}
              <div className="absolute inset-0 z-10 rounded-3xl overflow-hidden border-[12px] border-white shadow-2xl">
                <img 
                  src="/about-image.png" 
                  alt="Security Interface" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Stat Badge (Optional for extra "Sleekness") */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 z-20 bg-white p-5 rounded-3xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-100">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Status</div>
                  <div className="text-lg font-black text-slate-900 leading-tight tracking-tight">System Secured</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;