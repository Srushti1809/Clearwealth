/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Bell, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  PieChart, 
  Lock, 
  Zap,
  Award,
  ArrowRight,
  EyeOff,
  Database,
  Globe,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Tab = 'dashboard' | 'tax' | 'learning' | 'experts' | 'docs';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (t: Tab) => void }) => (
  <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center md:top-0 md:bottom-auto md:border-b md:border-t-0 z-50">
    <div className="hidden md:flex items-center gap-2 mr-8">
      <div className="w-8 h-8 bg-indigo-900 rounded-lg flex items-center justify-center">
        <Shield className="text-emerald-400 w-5 h-5" />
      </div>
      <span className="font-bold text-xl text-indigo-950 tracking-tight">ClearWealth</span>
    </div>
    <div className="flex flex-1 justify-around md:justify-start md:gap-8">
      {[
        { id: 'dashboard', icon: TrendingUp, label: 'Wealth' },
        { id: 'tax', icon: Shield, label: 'Tax' },
        { id: 'learning', icon: BookOpen, label: 'Learn' },
        { id: 'experts', icon: Users, label: 'Experts' },
        { id: 'docs', icon: Database, label: 'Docs' },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id as Tab)}
          className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 transition-colors ${
            activeTab === item.id ? 'text-indigo-900 font-semibold' : 'text-slate-400'
          }`}
        >
          <item.icon size={20} />
          <span className="text-[10px] md:text-sm uppercase tracking-wider md:normal-case md:tracking-normal">{item.label}</span>
        </button>
      ))}
    </div>
    <div className="hidden md:flex items-center gap-4">
      <Bell size={20} className="text-slate-400 cursor-pointer" />
      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
        JD
      </div>
    </div>
  </nav>
);

const Dashboard = () => (
  <div className="space-y-6">
    <header className="flex justify-between items-end">
      <div>
        <h1 className="text-3xl font-bold text-indigo-950">Hello, Jay</h1>
        <p className="text-slate-500">Your financial health is looking <span className="text-emerald-600 font-semibold">Excellent</span></p>
      </div>
      <div className="bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100 flex items-center gap-2">
        <Zap size={16} className="text-emerald-600" />
        <span className="text-emerald-700 font-bold">842 XP</span>
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-indigo-900 text-white p-6 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-indigo-200 text-sm uppercase tracking-widest">Net Worth</p>
          <h2 className="text-4xl font-bold">₹42,85,200</h2>
          <div className="flex items-center gap-2 text-emerald-400 text-sm mt-2">
            <TrendingUp size={14} />
            <span>+12.4% this year</span>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-10">
          <TrendingUp size={120} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <p className="text-slate-400 text-sm uppercase tracking-widest">Tax Liability (Est.)</p>
        <h2 className="text-3xl font-bold text-indigo-950">₹1,24,000</h2>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div className="bg-indigo-600 h-full w-2/3"></div>
        </div>
        <p className="text-xs text-slate-500">₹85,000 saved via 80C & 80D</p>
      </div>

      <div className="bg-emerald-600 text-white p-6 rounded-3xl shadow-xl space-y-4">
        <p className="text-emerald-100 text-sm uppercase tracking-widest">Ghost Mode</p>
        <p className="text-sm leading-relaxed">Buying that ₹1.2L iPhone will delay your retirement by <span className="font-bold">4 months</span>.</p>
        <button className="bg-white/20 hover:bg-white/30 transition-colors px-4 py-2 rounded-xl text-sm font-medium">
          Run Simulation
        </button>
      </div>
    </div>

    <section className="space-y-4">
      <h3 className="text-xl font-bold text-indigo-950">Predictive Alerts</h3>
      <div className="space-y-3">
        {[
          { title: 'New Section 194R Update', desc: 'This affects your freelance income from brand deals. Action required by March 31.', type: 'critical' },
          { title: 'Investment Opportunity', desc: 'You have ₹45,000 unutilized in Section 80C. Invest now to save ₹13,500 in tax.', type: 'action' }
        ].map((alert, i) => (
          <div key={i} className={`p-4 rounded-2xl border flex gap-4 items-start ${alert.type === 'critical' ? 'bg-red-50 border-red-100' : 'bg-indigo-50 border-indigo-100'}`}>
            <div className={`p-2 rounded-xl ${alert.type === 'critical' ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'}`}>
              <Bell size={18} />
            </div>
            <div>
              <h4 className="font-bold text-indigo-950">{alert.title}</h4>
              <p className="text-sm text-slate-600 mt-1">{alert.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const TaxEngine = () => (
  <div className="space-y-6">
    <header>
      <h1 className="text-3xl font-bold text-indigo-950">Tax Intelligence</h1>
      <p className="text-slate-500">Real-time law updates & personalized filing</p>
    </header>

    <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
      <div className="bg-indigo-950 p-6 text-white flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold">Visual Tax Journey</h3>
          <p className="text-indigo-300 text-sm">See where your taxes go</p>
        </div>
        <PieChart size={24} className="text-emerald-400" />
      </div>
      <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Infrastructure', val: '28%', color: 'bg-indigo-500' },
          { label: 'Education', val: '22%', color: 'bg-emerald-500' },
          { label: 'Defense', val: '18%', color: 'bg-slate-500' },
          { label: 'Healthcare', val: '15%', color: 'bg-blue-500' },
        ].map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
              <span className="text-xs font-bold text-indigo-950">{item.val}</span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-indigo-950">Recent Law Changes</h3>
        <button className="text-indigo-600 text-sm font-semibold flex items-center gap-1">
          View All <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'Budget 2024: New Regime Default', impact: 'High', summary: 'Standard deduction increased to ₹75,000 for salaried individuals.' },
          { title: 'TCS on Foreign Remittance', impact: 'Medium', summary: 'New thresholds for LRS transactions above ₹7 Lakhs.' },
        ].map((law, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${law.impact === 'High' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                {law.impact} Impact
              </span>
              <Globe size={16} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
            </div>
            <h4 className="font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors">{law.title}</h4>
            <p className="text-sm text-slate-500 mt-2 line-clamp-2">{law.summary}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const LearningHub = () => (
  <div className="space-y-6">
    <header>
      <h1 className="text-3xl font-bold text-indigo-950">Learning Hub</h1>
      <p className="text-slate-500">Master your money in 2 minutes a day</p>
    </header>

    <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
      {['All', 'Tax', 'Investing', 'Budgeting', 'Business'].map((cat) => (
        <button key={cat} className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${cat === 'All' ? 'bg-indigo-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
          {cat}
        </button>
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 p-8 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Award size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Daily Quest</span>
          </div>
          <h2 className="text-2xl font-bold">The Magic of Compounding</h2>
          <p className="text-indigo-200 text-sm leading-relaxed">Learn how ₹5,000/month becomes ₹1 Crore. Complete this lesson to earn 50 XP.</p>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all">
            Start Lesson <ArrowRight size={18} />
          </button>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <BookOpen size={200} />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-indigo-950">Leaderboard</h3>
        <div className="bg-white rounded-3xl border border-slate-100 divide-y divide-slate-50">
          {[
            { name: 'Rahul S.', xp: '2,450', rank: 1 },
            { name: 'Priya K.', xp: '2,120', rank: 2 },
            { name: 'You', xp: '842', rank: 12 },
          ].map((user, i) => (
            <div key={i} className="p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className={`w-6 text-sm font-bold ${user.rank <= 3 ? 'text-emerald-600' : 'text-slate-400'}`}>#{user.rank}</span>
                <span className="font-medium text-indigo-950">{user.name}</span>
              </div>
              <span className="text-sm font-bold text-slate-500">{user.xp} XP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ExpertMarketplace = () => (
  <div className="space-y-6">
    <header>
      <h1 className="text-3xl font-bold text-indigo-950">Expert Connect</h1>
      <p className="text-slate-500">Verified CAs and Financial Advisors</p>
    </header>

    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
      <input 
        type="text" 
        placeholder="Search by expertise (GST, NRI Tax, Crypto...)" 
        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
      />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { name: 'CA Ananya Sharma', exp: '12+ Years', rating: '4.9', price: '₹1,499', tags: ['Corporate Tax', 'Audit'] },
        { name: 'CA Vikram Mehta', exp: '8+ Years', rating: '4.8', price: '₹999', tags: ['Freelance', 'GST'] },
      ].map((expert, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-start">
              <h4 className="font-bold text-indigo-950">{expert.name}</h4>
              <div className="flex items-center gap-1 text-emerald-600 text-sm font-bold">
                <Award size={14} /> {expert.rating}
              </div>
            </div>
            <p className="text-xs text-slate-500">{expert.exp} Experience</p>
            <div className="flex flex-wrap gap-2">
              {expert.tags.map(t => <span key={t} className="px-2 py-1 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-medium">{t}</span>)}
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-indigo-900 font-bold">{expert.price}<span className="text-slate-400 font-normal text-xs">/session</span></span>
              <button className="bg-indigo-900 text-white px-4 py-2 rounded-xl text-xs font-bold">Book Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DocumentVault = () => (
  <div className="space-y-6">
    <header className="flex justify-between items-start">
      <div>
        <h1 className="text-3xl font-bold text-indigo-950">Zero-Knowledge Vault</h1>
        <p className="text-slate-500">Your data is encrypted and never stored raw</p>
      </div>
      <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
        <Lock size={20} />
      </div>
    </header>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[
        { label: 'Bank Statements', count: 12, icon: Database },
        { label: 'Salary Slips', count: 8, icon: Shield },
        { label: 'Investment Proofs', count: 15, icon: TrendingUp },
        { label: 'Tax Receipts', count: 4, icon: Award },
      ].map((folder, i) => (
        <div key={i} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-3 cursor-pointer hover:border-indigo-200 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <folder.icon size={20} />
          </div>
          <div>
            <h4 className="font-bold text-indigo-950 text-sm">{folder.label}</h4>
            <p className="text-xs text-slate-400">{folder.count} files</p>
          </div>
        </div>
      ))}
    </div>

    <section className="space-y-4">
      <h3 className="text-xl font-bold text-indigo-950">Audit Trail</h3>
      <div className="bg-white rounded-3xl border border-slate-100 divide-y divide-slate-50">
        {[
          { event: 'Document Encrypted', time: '2 mins ago', user: 'System' },
          { event: 'Expert Access (CA Ananya)', time: '1 hour ago', user: 'Authorized' },
          { event: 'New Login', time: 'Yesterday', user: 'You (iPhone 15)' },
        ].map((log, i) => (
          <div key={i} className="p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <div>
                <p className="text-sm font-medium text-indigo-950">{log.event}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">{log.user}</p>
              </div>
            </div>
            <span className="text-xs text-slate-400">{log.time}</span>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const ProductDocument = () => (
  <div className="space-y-12 max-w-4xl mx-auto py-12">
    <section>
      <h1 className="text-4xl font-extrabold text-indigo-950 mb-4">ClearWealth Product Document</h1>
      <p className="text-xl text-slate-600">Solving the deep, unresolved pain points in personal finance and tax management.</p>
    </section>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-indigo-900">1. Complex Tax Laws</h3>
        <p className="text-slate-600">AI-driven engine that parses government circulars in real-time, providing plain-language explanations and predictive alerts personalized to the user's profile.</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-indigo-900">2. Data Security</h3>
        <p className="text-slate-600">Zero-knowledge architecture. Documents are encrypted client-side. We only store metadata. Audit trails show exactly who accessed what and when.</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-indigo-900">3. Financial Awareness</h3>
        <p className="text-slate-600">Gamified modules with XP and badges. "Ghost Mode" simulations show the long-term impact of today's spending decisions.</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-indigo-900">4. Trust & Experts</h3>
        <p className="text-slate-600">Escrow-based marketplace for verified CAs. Blockchain-stamped receipts provide tamper-proof proof of compliance.</p>
      </div>
    </div>

    <section className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
      <h3 className="text-2xl font-bold text-indigo-900 mb-4">Monetization Strategy</h3>
      <ul className="list-disc list-inside space-y-2 text-slate-700">
        <li><strong>Freemium:</strong> Basic tax filing and financial literacy for all.</li>
        <li><strong>Pro Subscription:</strong> AI optimization, Ghost Mode, and Priority Support.</li>
        <li><strong>B2B2C:</strong> White-label solutions for CA firms and corporate employee benefits.</li>
      </ul>
    </section>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab | 'doc'>('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 pb-24 md:pb-0 md:pt-20">
      <Navbar activeTab={activeTab === 'doc' ? 'dashboard' : activeTab} setActiveTab={setActiveTab as any} />
      
      <div className="fixed top-6 left-6 z-50 hidden md:block">
        <button 
          onClick={() => setActiveTab(activeTab === 'doc' ? 'dashboard' : 'doc')}
          className="bg-indigo-950 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:bg-indigo-900 transition-colors"
        >
          {activeTab === 'doc' ? 'Back to App' : 'View Product Doc'}
        </button>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'tax' && <TaxEngine />}
            {activeTab === 'learning' && <LearningHub />}
            {activeTab === 'experts' && <ExpertMarketplace />}
            {activeTab === 'docs' && <DocumentVault />}
            {activeTab === 'doc' && <ProductDocument />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Product Concept Overlay (Optional Toggle) */}
      <button 
        onClick={() => setIsMenuOpen(true)}
        className="fixed top-6 right-6 z-50 bg-indigo-950 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform md:hidden"
      >
        <Menu size={24} />
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[100] overflow-y-auto p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-bold text-indigo-950">Product Concept</h2>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-slate-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-12 pb-12">
              <section className="space-y-4">
                <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                  <Cpu size={20} /> App Architecture
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold mb-2">Frontend</h4>
                    <p className="text-sm text-slate-600">React Native (Mobile) + Next.js (Web PWA). Shared business logic via a Mono-repo.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold mb-2">Backend</h4>
                    <p className="text-sm text-slate-600">Node.js Microservices, PostgreSQL for relational data, Redis for caching.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold mb-2">Security</h4>
                    <p className="text-sm text-slate-600">AWS Nitro Enclaves for zero-knowledge processing. AES-256 at rest, TLS 1.3 in transit.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold mb-2">AI Layer</h4>
                    <p className="text-sm text-slate-600">Gemini 1.5 Pro for complex reasoning, Flash for real-time chat. Custom RAG for tax laws.</p>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                  <TrendingUp size={20} /> Monetization Model
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <span className="font-bold">Free Tier</span>
                    <span className="text-sm text-emerald-700">Basic Filing + Learning</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <span className="font-bold">Pro (₹1,999/yr)</span>
                    <span className="text-sm text-indigo-700">AI Tax Optimization + Ghost Mode</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-indigo-900 text-white rounded-2xl">
                    <span className="font-bold">Business (₹4,999/yr)</span>
                    <span className="text-sm text-indigo-200">GST + Payroll + Expert Support</span>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h3 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                  <Zap size={20} /> 90-Day MVP Roadmap
                </h3>
                <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                  {[
                    { day: 'Day 1-30', task: 'Core Engine: Bank/AIS Auto-import + Basic ITR Filing.' },
                    { day: 'Day 31-60', task: 'AI Layer: Tax Law Update Engine + Predictive Alerts.' },
                    { day: 'Day 61-90', task: 'Trust & Growth: Expert Marketplace + Learning Hub.' },
                  ].map((step, i) => (
                    <div key={i} className="pl-10 relative">
                      <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-indigo-600 border-2 border-white shadow-sm"></div>
                      <h4 className="font-bold text-indigo-950">{step.day}</h4>
                      <p className="text-sm text-slate-600">{step.task}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
