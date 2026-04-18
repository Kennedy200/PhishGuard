import React from 'react';
import { motion, easeOut } from 'framer-motion';
import { 
  Fingerprint, 
  BarChart3, 
  Database, 
  ShieldAlert, 
  Globe2, 
  Activity 
} from 'lucide-react';

const Features = () => {
  const featureList = [
    {
      icon: <Fingerprint />,
      title: "Static Feature Extraction",
      desc: "Analyzes 30+ URL attributes including length, entropy, and special character distribution to identify malicious patterns."
    },
    {
      icon: <Activity />,
      title: "Random Forest Algorithm",
      desc: "Powered by an ensemble learning method that achieves higher accuracy by combining multiple decision trees."
    },
    {
      icon: <Database />,
      title: "Massive Verified Dataset",
      desc: "Trained on over 20,000 confirmed phishing and legitimate URLs sourced from UCI and PhishTank repositories."
    },
    {
      icon: <ShieldAlert />,
      title: "Zero-Day Detection",
      desc: "Unlike blacklists, our AI detects brand new phishing sites the moment they are created based on behavioral DNA."
    },
    {
      icon: <Globe2 />,
      title: "Domain Intelligence",
      desc: "Evaluates domain age, SSL certificate validity, and WHOIS information to verify website authenticity."
    },
    {
      icon: <BarChart3 />,
      title: "Probability Scoring",
      desc: "Provides a granular confidence score for every scan, helping users make informed decisions about their safety."
    }
  ];

  // Animation variants for the staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
  };

  return (
    <section id="features" className="py-24 md:py-32 bg-slate-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs mb-4"
          >
            Technical Excellence
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter mb-6 leading-tight"
          >
            Built for the most <span className="text-blue-600 italic">demanding</span> security needs.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed"
          >
            PhishGuard combines academic research with industry-standard machine learning 
            to provide a defense system that evolves as fast as the attackers do.
          </motion.p>
        </div>

        {/* --- FEATURES GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_rgba(37,99,235,0.1)] hover:border-blue-100 transition-all duration-500 cursor-default"
            >
              {/* Icon Container with Glow Logic */}
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:shadow-[0_10px_25px_rgba(37,99,235,0.4)] transition-all duration-500">
                {React.cloneElement(feature.icon as React.ReactElement, {
                  size: 28,
                  className: "text-blue-600 group-hover:text-white transition-colors duration-500"
                } as any)}
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-base leading-relaxed font-medium mb-6">
                {feature.desc}
              </p>

              {/* Decorative Accent Line */}
              <div className="h-1.5 w-0 bg-blue-600 rounded-full group-hover:w-16 transition-all duration-700 ease-in-out" />
              
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/10 group-hover:to-blue-50/40 rounded-[2.5rem] -z-10 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* --- BOTTOM DOCUMENTATION LINK --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-24 text-center">
        </motion.div>
      </div>
    </section>
  );
};

export default Features;