import { 
  Mail, 
  MapPin, 
  X, 
  GitBranch, 
  Send
} from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-50 border-t border-slate-100">
      {/* --- CONTACT SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-blue-100/50 border border-slate-100 flex flex-col lg:flex-row gap-16">
          
          {/* Left: Contact Info */}
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6">
              Let’s build a <br />
              <span className="text-blue-600 italic">safer web.</span>
            </h2>
            <p className="text-slate-500 text-lg mb-10 font-medium">
              Have questions about our research or interested in integrating our 
              ML models? Reach out to our technical team.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Us</div>
                  <div className="text-slate-900 font-bold">research@phishguard.ai</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Location</div>
                  <div className="text-slate-900 font-bold">Lagos Research Center, NG</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simple Contact Form */}
          <div className="flex-1 bg-slate-50 p-8 md:p-10 rounded-[2rem]">
            <form className="space-y-4" onClick={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="First Name" 
                  className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>
              <textarea 
                rows={4} 
                placeholder="How can we help?" 
                className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
              />
              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* --- FOOTER LINKS --- */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16 px-4">
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-100">
                   <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900">PhishGuard</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                Pioneering machine learning solutions to create a world free of phishing threats.
              </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Product</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-bold">
              <li><a href="#features" className="hover:text-blue-600">Features</a></li>
              <li><a href="#" className="hover:text-blue-600">API Access</a></li>
              <li><a href="#" className="hover:text-blue-600">Case Studies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Research</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-bold">
              <li><a href="#about" className="hover:text-blue-600">Our Mission</a></li>
              <li><a href="#methodology" className="hover:text-blue-600">Dataset Specs</a></li>
              <li><a href="#" className="hover:text-blue-600">ML Whitepaper</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all"><X size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all"><GitBranch size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all"><GitBranch size={18} /></a>
            </div>
          </div>
        </div>

        {/* --- COPYRIGHT --- */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
          <p>© 2026 PhishGuard AI Research Thesis. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;