import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }: { 
  question: string, 
  answer: string, 
  isOpen: boolean, 
  onClick: () => void 
}) => {
  return (
    <div className={`border-b border-slate-100 transition-colors ${isOpen ? 'bg-slate-50/50' : 'bg-transparent'}`}>
      <button
        onClick={onClick}
        className="w-full py-7 px-2 flex items-center justify-between text-left group"
      >
        <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'}`}>
          {question}
        </span>
        <div className={`shrink-0 ml-4 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${isOpen ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-200 text-slate-400 group-hover:border-blue-600 group-hover:text-blue-600'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="pb-8 px-2 text-slate-500 text-base md:text-lg leading-relaxed font-medium max-w-4xl">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does PhishGuard detect phishing websites?",
      answer: "PhishGuard uses a Random Forest Machine Learning algorithm trained on over 20,000 verified URLs. It extracts 30+ features from a URL—such as domain age, SSL status, and character distribution—to determine if a site is fraudulent in real-time."
    },
    {
      question: "Is it better than my browser's built-in protection?",
      answer: "Most browsers rely on blacklists, which only block known threats. PhishGuard uses 'Behavioral Analysis,' allowing it to detect 'Zero-Day' phishing sites—malicious domains that were created just minutes ago and haven't been cataloged yet."
    },
    {
      question: "What dataset was used to train the AI?",
      answer: "The underlying model is trained on high-quality, labeled datasets from the UCI Machine Learning Repository and PhishTank. This ensures a high detection accuracy rate of approximately 98.4% while minimizing false positives."
    },
    {
      question: "Does PhishGuard store my browsing history?",
      answer: "No. Privacy is a core pillar of our research. Our system performs static analysis on the URL provided without storing personal data, cookies, or tracking your browsing activity."
    },
    {
      question: "Can I integrate PhishGuard into my business?",
      answer: "Yes. PhishGuard is built with a scalable FastAPI backend, making it easy to integrate into enterprise email filters, firewalls, or custom security dashboards via our secure API."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <HelpCircle size={14} /> Common Questions
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter"
          >
            Everything you need <br />
            <span className="text-blue-600 italic">to know.</span>
          </motion.h2>
        </div>

        {/* Accordion List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="border-t border-slate-100"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={activeIndex === index}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;