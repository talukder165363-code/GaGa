import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, UserCheck, AlertTriangle, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

export default function TermsView() {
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
            <span className="font-semibold text-white">Terms of Service</span>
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
            <FileText className="w-16 h-16 text-[#00ff88] mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-white/50 max-w-xl mx-auto">
              Please read these terms carefully before using GaGa Chat. By using our service, you
              agree to these terms.
            </p>
          </div>

          <div className="space-y-12">
            {/* Section 1 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Acceptance of Terms</h2>
              </div>
              <p className="text-white/60 leading-relaxed">
                By accessing or using GaGa Chat, you agree to be bound by these Terms of Service
                and our Privacy Policy. If you do not agree to these terms, please do not use our
                service. You must be at least 13 years old to use GaGa Chat.
              </p>
            </section>

            {/* Section 2 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">User Accounts</h2>
              </div>
              <p className="text-white/60 leading-relaxed mb-4">
                When you create an account with GaGa Chat, you are responsible for:
              </p>
              <ul className="space-y-2 text-white/60">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Maintaining the confidentiality of your account credentials
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  All activities that occur under your account
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Providing accurate and complete information
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Notifying us immediately of any unauthorized access
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Prohibited Activities</h2>
              </div>
              <p className="text-white/60 leading-relaxed mb-4">
                You agree not to use GaGa Chat for any unlawful purpose or to engage in any activity
                that:
              </p>
              <ul className="space-y-2 text-white/60">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Violates any applicable laws or regulations
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Infringes on the rights of others
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Distributes spam, malware, or harmful content
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 flex-shrink-0" />
                  Attempts to interfere with the service&apos;s security
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Scale className="w-6 h-6 text-[#00ff88]" />
                <h2 className="text-xl font-semibold text-white">Limitation of Liability</h2>
              </div>
              <p className="text-white/60 leading-relaxed">
                GaGa Chat is provided &ldquo;as is&rdquo; without warranties of any kind. While we
                strive to maintain service availability and security, we cannot guarantee
                uninterrupted access. In no event shall GaGa Chat be liable for any indirect,
                incidental, special, consequential, or punitive damages.
              </p>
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
