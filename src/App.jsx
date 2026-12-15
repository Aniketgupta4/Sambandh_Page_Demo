import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  Send,
  Home,
  Users,
  MessageCircle,
  User,
  ChevronRight,
  MoreVertical,
  Infinity as InfinityIcon,
  Calendar,
} from 'lucide-react';
import { PARTNER_INFO, INITIAL_MESSAGES } from './data/mockChat';
import { useVisualViewport } from './hooks/useVisualViewport';
import MessageBubble from './components/MessageBubble';
import ChatStateView from './components/ChatStateView';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', active: false },
  { icon: Users, label: 'Connections', active: false },
  { icon: InfinityIcon, label: 'Setu Guide', active: false },
  { icon: MessageCircle, label: 'Chat', active: true },
  { icon: User, label: 'Profile', active: false },
];

export default function App() {
  const viewportHeight = useVisualViewport();
  const [viewState, setViewState] = useState('ready');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const bottomRef = useRef(null);
  const menuRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, viewState, viewportHeight]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (viewState === 'empty') setViewState('ready');

    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  const switchState = (nextState) => {
    setViewState(nextState);
    setMenuOpen(false);
    if (nextState === 'empty') setMessages([]);
    if (nextState === 'ready' && messages.length === 0) setMessages(INITIAL_MESSAGES);
  };

  const isInputDisabled = viewState === 'loading' || viewState === 'error';

  return (
    <div
      style={{ height: `${viewportHeight}px` }}
      className="fixed inset-0 w-full overflow-hidden flex bg-[#F7F3EB] text-[#2B2124] font-sans"
    >
      {/* Left Navigation Sidebar (Desktop & Tablet) */}
      <aside className="hidden md:flex md:w-56 shrink-0 flex-col justify-between border-r border-[#E8DFD3] bg-[#FDFBF7] p-4">
        <div>
          <div className="mb-6 px-2">
            <h2 className="text-base font-bold text-[#B03A64]">Sambandh Setu</h2>
            <p className="text-[11px] text-[#7A686D]">Find with purpose. Connect with trust.</p>
          </div>
          <nav className="space-y-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer transition ${
                  item.active
                    ? 'bg-[#B03A64] text-white font-medium shadow-xs'
                    : 'text-[#4A3B40] hover:bg-[#F3ECE1]'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
            ))}
          </nav>
        </div>

        <p className="text-[11px] text-center text-[#8C7B80] px-2 leading-relaxed">
          Meaningful connections begin with shared values.
        </p>
      </aside>

      {/* Main Content Area (Chat Card + Right Overview) */}
      <div className="flex-1 min-w-0 min-h-0 flex md:p-4 md:gap-4 overflow-hidden">
        {/* Center Chat Card */}
        <main className="flex-1 min-w-0 min-h-0 flex flex-col bg-white md:rounded-2xl md:border md:border-[#E8DFD3] md:shadow-xs overflow-hidden">
          {/* Pinned Chat Header */}
          <header className="shrink-0 flex items-center justify-between px-3 sm:px-5 py-3 border-b border-[#EFE7DC] bg-white">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                className="md:hidden p-1.5 rounded-full hover:bg-[#F3ECE1] text-[#2B2124] cursor-pointer"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-9 h-9 rounded-full bg-[#F3DCE4] text-[#B03A64] font-semibold flex items-center justify-center shrink-0">
                {PARTNER_INFO.initial}
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-semibold leading-tight truncate">{PARTNER_INFO.name}</h1>
                <p className="text-xs text-[#6E5D62] truncate">{PARTNER_INFO.stage}</p>
              </div>
            </div>

            {/* 3-Dot Menu for Previewing States */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-[#F3ECE1] text-[#4A3B40] transition cursor-pointer"
                aria-label="Chat options"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-[#E6DDD0] shadow-lg py-1.5 z-30 text-xs">
                  <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8C7B80]">
                    Preview UI State
                  </p>
                  {[
                    { id: 'ready', label: 'Active Chat' },
                    { id: 'loading', label: 'Loading State' },
                    { id: 'empty', label: 'Empty State' },
                    { id: 'error', label: 'Error State' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => switchState(opt.id)}
                      className={`w-full text-left px-3 py-2 hover:bg-[#F7F3EB] transition cursor-pointer flex items-center justify-between ${
                        viewState === opt.id ? 'text-[#B03A64] font-semibold' : 'text-[#2B2124]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {viewState === opt.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B03A64]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Scrollable Messages Area with Custom Thin Scrollbar */}
          <div className="chat-scroll flex-1 min-h-0 overflow-y-auto px-3 sm:px-5 py-4 space-y-3 bg-white">
            {/* Connection Banner placed cleanly inside scroll flow so messages NEVER hide behind it */}
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
              <div className="flex items-start gap-2.5">
                <InfinityIcon className="w-5 h-5 text-[#B03A64] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#2B2124]">You&apos;re connected</p>
                  <p className="text-[11px] text-[#6E5D62]">
                    Continue your Setu journey together at your own pace.
                  </p>
                </div>
              </div>
              <button className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white border border-[#E2D6C8] hover:border-[#B03A64] text-[#2B2124] hover:text-[#B03A64] text-xs font-medium transition cursor-pointer">
                View Journey <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {viewState !== 'ready' ? (
              <ChatStateView
                viewState={viewState}
                onRetry={() => switchState('ready')}
                onSelectPrompt={handleSend}
              />
            ) : (
              <>
                <div className="text-center py-1">
                  <span className="text-[11px] px-3 py-0.5 rounded-full bg-[#F3ECE1] text-[#7A686D]">
                    Today
                  </span>
                </div>
                {messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    partnerInitial={PARTNER_INFO.initial}
                  />
                ))}
                <div ref={bottomRef} />
              </>
            )}
          </div>

          {/* Pinned Bottom Input Bar (Stays right above mobile keyboard) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputText);
            }}
            className="shrink-0 px-3 sm:px-5 py-2.5 border-t border-[#EFE7DC] bg-[#FDFBF7]"
          >
            <div className="flex items-center gap-2 max-w-3xl mx-auto">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onFocus={() => setTimeout(scrollToBottom, 150)}
                placeholder="Type a message..."
                disabled={isInputDisabled}
                className="flex-1 bg-white border border-[#E2D6C8] focus:border-[#B03A64] focus:outline-none rounded-full px-4 py-2.5 text-sm text-[#2B2124] placeholder:text-[#9A898E] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isInputDisabled}
                className="w-10 h-10 rounded-full bg-[#B03A64] hover:bg-[#962E53] disabled:bg-[#D8C7CE] text-white flex items-center justify-center transition shrink-0 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </main>

        {/* Right Connection Overview Card (Large Desktop only) */}
        <aside className="hidden lg:block lg:w-64 shrink-0 space-y-3">
          <div className="bg-white border border-[#E8DFD3] rounded-2xl p-4 shadow-xs space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-[#2B2124]">Connection overview</h3>
              <p className="text-[11px] text-[#1E6B52] flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E6B52]" />
                Connected
              </p>
            </div>
            <div className="pt-2 border-t border-[#F1EAE0] space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#4A3B40] font-medium">
                  <InfinityIcon className="w-4 h-4 text-[#B03A64]" />
                  Setu Journey
                </span>
                <span className="text-[#6E5D62] flex items-center gap-0.5">
                  Discuss <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#4A3B40] font-medium">
                  <Calendar className="w-4 h-4 text-[#B03A64]" />
                  Connected on
                </span>
                <span className="text-[#6E5D62]">{PARTNER_INFO.connectedOn}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#EFF7F3] border border-[#CFE5DA] rounded-2xl p-3.5 text-[11px] text-[#1E5240] leading-relaxed">
            Both partners must confirm stage completion before moving forward.
          </div>
        </aside>
      </div>
    </div>
  );
}
