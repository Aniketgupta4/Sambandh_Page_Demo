import React from 'react';
import { AlertCircle, RefreshCw, MessageCircle } from 'lucide-react';
import { STARTER_PROMPTS } from '../data/mockChat';

export default function ChatStateView({ viewState, onRetry, onSelectPrompt }) {
  if (viewState === 'loading') {
    return (
      <div className="space-y-3 py-2 animate-pulse" aria-label="Loading messages">
        <div className="h-12 w-2/3 rounded-2xl bg-[#EFE8DC]" />
        <div className="h-12 w-1/2 rounded-2xl bg-[#F3DCE4] ml-auto" />
        <div className="h-16 w-3/4 rounded-2xl bg-[#EFE8DC]" />
        <div className="h-11 w-2/5 rounded-2xl bg-[#F3DCE4] ml-auto" />
      </div>
    );
  }

  if (viewState === 'error') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-4">
        <div className="w-12 h-12 rounded-full bg-[#FBEAEF] text-[#B03A64] flex items-center justify-center mb-3">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-[#2B2124]">Unable to load messages</h3>
        <p className="text-xs text-[#6E5D62] mt-1 max-w-xs">
          Please check your connection and try again. Your chat history is safe.
        </p>
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B03A64] hover:bg-[#962E53] text-white text-xs font-medium transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </button>
      </div>
    );
  }

  if (viewState === 'empty') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-4">
        <div className="w-12 h-12 rounded-full bg-[#E5F2EC] text-[#1E6B52] flex items-center justify-center mb-3">
          <MessageCircle className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-semibold text-[#2B2124]">Start a conversation</h3>
        <p className="text-xs text-[#6E5D62] mt-1 mb-4 max-w-xs">
          Pick a starter below or write your own message when you feel ready.
        </p>
        <div className="flex flex-col gap-2 w-full max-w-sm">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => onSelectPrompt(prompt)}
              className="text-left text-xs px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F8E8EE]/70 border border-[#E6DDD0] transition cursor-pointer"
            >
              “{prompt}”
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
