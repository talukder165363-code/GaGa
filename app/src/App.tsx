import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import './App.css';
import { AuthProvider } from '@/context/AuthContext';
import { ChatProvider } from '@/context/ChatContext';
import Navbar from '@/components/Navbar';
import LandingView from '@/views/LandingView';
import AuthView from '@/views/AuthView';
import ChatView from '@/views/ChatView';
import PrivacyView from '@/views/PrivacyView';
import TermsView from '@/views/TermsView';
import ChatsPage from '@/pages/ChatsPage';
import ChatRoomPage from '@/pages/ChatRoomPage';
import ProfilePage from '@/pages/ProfilePage';
import WalletPage from '@/pages/WalletPage';
import TimelinePage from '@/pages/TimelinePage';
import MorePage from '@/pages/MorePage';
import ContactsPage from '@/pages/ContactsPage';
import QRScannerPage from '@/pages/QRScannerPage';
import { Toaster } from '@/components/ui/sonner';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const location = useLocation();
  const isChatPage = location.pathname === '/chat';

  return (
    <>
      {!isChatPage && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><LandingView /></PageWrapper>} />
          <Route path="/auth" element={<PageWrapper><AuthView /></PageWrapper>} />
          <Route path="/chat" element={<PageWrapper><ChatView /></PageWrapper>} />
          <Route path="/chats" element={<PageWrapper><ChatsPage /></PageWrapper>} />
          <Route path="/chat-room" element={<PageWrapper><ChatRoomPage /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><ProfilePage /></PageWrapper>} />
          <Route path="/wallet" element={<PageWrapper><WalletPage /></PageWrapper>} />
          <Route path="/timeline" element={<PageWrapper><TimelinePage /></PageWrapper>} />
          <Route path="/more" element={<PageWrapper><MorePage /></PageWrapper>} />
          <Route path="/contacts" element={<PageWrapper><ContactsPage /></PageWrapper>} />
          <Route path="/qr-scanner" element={<PageWrapper><QRScannerPage /></PageWrapper>} />
          <Route path="/privacy" element={<PageWrapper><PrivacyView /></PageWrapper>} />
          <Route path="/terms" element={<PageWrapper><TermsView /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <AppContent />
        <Toaster />
      </ChatProvider>
    </AuthProvider>
  );
}
