import React from 'react';
import { CheckCheck } from 'lucide-react';

export default function MessageBubble({ message, partnerInitial }) {
  const isMe = message.sender === 'me';

  return (
    <div className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
      {!isMe && (
        <div className="w-7 h-7 rounded-full bg-[#F3DCE4] text-[#B03A64] text-xs font-semibold flex items-center justify-center shrink-0 mb-0.5">
          {partnerInitial}
        </div>
      )}

      <div
        className={`max-w-[78%] sm:max-w-[65%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-xs ${
          isMe
            ? 'bg-[#B03A64] text-white rounded-br-sm'
            : 'bg-[#F8F5F0] border border-[#EAE2D6] text-[#2B2124] rounded-bl-sm'
        }`}
      >
        <p className="break-words">{message.text}</p>
        <div
          className={`flex items-center justify-end gap-1 text-[10px] mt-1 ${
            isMe ? 'text-white/80' : 'text-[#8C7B80]'
          }`}
        >
          <span>{message.time}</span>
          {isMe && <CheckCheck className="w-3 h-3" />}
        </div>
      </div>
    </div>
  );
}
