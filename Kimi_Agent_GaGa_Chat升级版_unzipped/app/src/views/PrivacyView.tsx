import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, EyeOff, Database, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

export default function PrivacyView() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      {/* Header */}
      <div className="border-b border-white/10 glass-strong">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="GaGa Chat" className="w-6 h-6 rounded-full" />
            <span className="font-semibold text-white">Privacy Policy</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-16">
            <Shield className="w-16 h-16 text-[#00ff88] mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-white/50 max-w-xl mx-auto">
              Your privacy is our top priority. Learn how we protect your data and keep your
              communications secure.
            </p>
          </div>

          <div className="space-y-12">
            {/* Section 1 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">End-to-End Encryption</h2>
              </div>
              <p className="text-white/60 leading-relaxed">
                All messages sent through GaGa Chat are protected with end-to-end encryption using
                the Signal Protocol. This means only you and the intended recipient can read your
                messages. Not even our team can access your conversation content.
              </p>
            </section>

            {/* Section 2 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <EyeOff className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Zero Data Selling</h2>
              </div>
              <p className="text-white/60 leading-relaxed">
                We never sell, rent, or trade your personal information to third parties. Your data
                belongs to you and you alone. We do not use your personal data for advertising
                purposes.
              </p>
            </section>

            {/* Section 3 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Data We Collect</h2>
              </div>
              <p className="text-white/60 leading-relaxed mb-4">
                We collect only the minimum data necessary to provide our service:
              </p>
              <ul className="space-y-2 text-white/60">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Account information (name, email) for authentication
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Encrypted message content (which we cannot read)
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Device information for security and optimization
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Your Rights</h2>
              </div>
              <p className="text-white/60 leading-relaxed mb-4">
                Under GDPR and other privacy regulations, you have the right to:
              </p>
              <ul className="space-y-2 text-white/60">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Access your personal data
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Request deletion of your account and data
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Export your data
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Opt-out of non-essential data collection
                </li>
              </ul>
            </section>
          </div>

          <p className="text-center text-white/30 text-sm mt-16">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
