# GaGa Chat - Technical Specification

## Component Inventory

### shadcn/ui Components
| Component | Purpose |
|-----------|---------|
| Button | CTAs, navigation buttons, send button |
| Input | Search bar, chat input, auth form fields |
| Card | Feature cards, stat cards, chat list items |
| Avatar | User avatars in chat list and header |
| Badge | Version badge, online status indicators |
| Tabs | Auth page Sign In / Sign Up toggle |
| ScrollArea | Chat messages scrollable area |
| Separator | Visual dividers |
| Tooltip | Icon button tooltips |

### Custom Components

| Component | File | Purpose |
|-----------|------|---------|
| NeonNetworkGlobe | `src/components/NeonNetworkGlobe.tsx` | 3D hero background (Three.js) |
| DeviceMockupCarousel | `src/components/DeviceMockupCarousel.tsx` | 3D CSS rotating phone showcase |
| Navbar | `src/components/Navbar.tsx` | Fixed top navigation bar |
| Footer | `src/components/Footer.tsx` | Site footer with links |
| ChatInterface | `src/components/ChatInterface.tsx` | Main chat app layout |
| ChatSidebar | `src/components/ChatSidebar.tsx` | Left sidebar with chat list |
| ChatMessages | `src/components/ChatMessages.tsx` | Message display area |
| ChatInput | `src/components/ChatInput.tsx` | Message input bar |
| MessageBubble | `src/components/MessageBubble.tsx` | Individual message component |
| TypingIndicator | `src/components/TypingIndicator.tsx` | Three-dot typing animation |
| FeatureCard | `src/components/FeatureCard.tsx` | Landing page feature cards |
| StatCard | `src/components/StatCard.tsx` | Stats bar cards in hero |
| AuthForm | `src/components/AuthForm.tsx` | Sign In / Sign Up form |

## Animation Implementation Plan

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| 3D Neon Globe | Three.js + @react-three/fiber | Custom shader material on icosahedron with animated uniforms, particle ring with additive blending | High |
| 3D Device Carousel | CSS 3D Transforms | CSS keyframe animation with rotateY, preserve-3d, translateZ positioning | Medium |
| Page Transitions | Framer Motion | AnimatePresence wrapping routes with fade/slide variants | Low |
| Message Send | Framer Motion | AnimatePresence + motion.div with slide up + fade in | Low |
| Typing Indicator | CSS Keyframes | Three dots with sequential bounce animation | Low |
| Online Pulse | CSS Keyframes | Pulsing ring animation on green dot | Low |
| Scroll Reveal | Framer Motion | useInView hook + motion.div with y/opacity variants | Low |
| Navbar Blur | CSS | backdrop-filter: blur(12px) on scroll | Low |
| Hover Effects | Framer Motion | whileHover={{ scale: 1.02 }} with shadow transitions | Low |
| Stat Cards Entrance | Framer Motion | Staggered children animation on mount | Low |
| Hero Text Entrance | Framer Motion | Sequential fade+slide in for badge, headline, subheadline, CTAs | Medium |
| Chat List Active | CSS | Border + box-shadow transition on active state | Low |
| Scrollbar Styling | CSS | Custom thin scrollbar with green accent | Low |

## State Management Plan

### React Context (useContext)
- **AuthContext**: Manages authentication state (user, login, logout)
- **ChatContext**: Manages conversations, messages, active chat
- **ThemeContext**: Manages dark/light mode (dark mode default)

### State Structure
```typescript
// Auth State
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Chat State
interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: Record<string, Message[]>;
  isTyping: boolean;
}

// Conversation
interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

// Message
interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
}
```

## Routing Plan

| Route | View | Description |
|-------|------|-------------|
| `/` | LandingView | Marketing landing page with hero, features, CTA, footer |
| `/auth` | AuthView | Login/Register page with tab toggle |
| `/chat` | ChatView | Main chat application (requires auth) |
| `/privacy` | PrivacyView | Privacy policy page |
| `/terms` | TermsView | Terms of service page |

Protected routes redirect to `/auth` if not authenticated.

## Dependencies

```json
{
  "three": "^0.160.0",
  "@react-three/fiber": "^8.15.0",
  "@react-three/drei": "^9.92.0",
  "framer-motion": "^11.0.0",
  "lucide-react": "^0.400.0",
  "react-router-dom": "^6.21.0"
}
```

## File Structure

```
src/
├── components/
│   ├── NeonNetworkGlobe.tsx      # 3D globe (Three.js)
│   ├── DeviceMockupCarousel.tsx  # 3D CSS carousel
│   ├── Navbar.tsx                # Fixed navigation
│   ├── Footer.tsx                # Site footer
│   ├── AuthForm.tsx              # Sign in/up form
│   ├── ChatInterface.tsx         # Main chat layout
│   ├── ChatSidebar.tsx           # Chat list sidebar
│   ├── ChatMessages.tsx          # Messages area
│   ├── ChatInput.tsx             # Input bar
│   ├── MessageBubble.tsx         # Single message
│   ├── TypingIndicator.tsx       # Typing dots
│   ├── FeatureCard.tsx           # Feature card
│   └── StatCard.tsx              # Stat card
├── context/
│   ├── AuthContext.tsx           # Auth state management
│   └── ChatContext.tsx           # Chat state management
├── views/
│   ├── LandingView.tsx           # Landing page
│   ├── AuthView.tsx              # Auth page
│   ├── ChatView.tsx              # Chat app
│   ├── PrivacyView.tsx           # Privacy page
│   └── TermsView.tsx             # Terms page
├── data/
│   └── mockData.ts               # Mock conversations/messages
├── App.tsx                       # Root with routing
├── main.tsx                      # Entry point
└── index.css                     # Global styles + animations
```

## CSS Animations to Add

```css
/* Typing indicator */
@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-4px); }
}

/* Online pulse */
@keyframes pulse-ring {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2); opacity: 0; }
}

/* 3D Carousel */
@keyframes spin-photo {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(360deg); }
}

/* Scroll reveal */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

## Implementation Order

1. Set up project structure and routing
2. Implement global styles and CSS animations
3. Create context providers (Auth, Chat)
4. Build Landing View (Hero with globe, Stats, Features, CTA, Footer)
5. Build Auth View (form with tabs)
6. Build Chat View (Sidebar, Messages, Input)
7. Add Privacy and Terms pages
8. Implement all animations
9. Test and polish
