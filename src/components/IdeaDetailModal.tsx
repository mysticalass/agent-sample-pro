import React, { useState } from 'react';
import { X, ThumbsUp, MessageSquare, Share2, Bookmark, TrendingDown, TrendingUp, Send } from 'lucide-react';
import { IdeaItem } from '../types';

interface IdeaDetailModalProps {
  idea: IdeaItem | null;
  onClose: () => void;
}

export const IdeaDetailModal: React.FC<IdeaDetailModalProps> = ({ idea, onClose }) => {
  const [likes, setLikes] = useState<number>(idea ? idea.likes : 0);
  const [hasLiked, setHasLiked] = useState<boolean>(false);
  const [comments, setComments] = useState<Array<{ id: string; author: string; text: string; time: string }>>([
    { id: '1', author: 'QuantTrader_Pro', text: 'Great structure analysis! Watching $67k level closely.', time: '1 hour ago' },
    { id: '2', author: 'CryptoWhale_88', text: 'Inverse head & shoulders pattern looks clean on 4h timeframe.', time: '30 mins ago' },
  ]);
  const [newComment, setNewComment] = useState('');

  if (!idea) return null;

  const handleLike = () => {
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        author: 'You',
        text: newComment.trim(),
        time: 'Just now',
      },
    ]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#131722] border border-[#2A2E39] rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#1E222D] border-b border-[#2A2E39] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#2962ff] bg-[#2962ff]/10 border border-[#2962ff]/30 px-2.5 py-1 rounded font-bold">
              {idea.symbol}
            </span>
            <span className="text-xs text-[#B2B5BE] font-mono">• {idea.timeframe}</span>
            <span className="text-xs text-[#B2B5BE] font-mono">• {idea.timeAgo}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#B2B5BE] hover:text-white rounded hover:bg-[#262a35] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Title & Author */}
          <div>
            <h1 className="text-2xl font-bold text-white mb-3 leading-snug">{idea.title}</h1>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#2962ff] flex items-center justify-center font-bold text-xs text-white">
                {idea.author[0]}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{idea.author}</div>
                <div className="text-xs text-[#B2B5BE]">Top Author • Verified Pine Developer</div>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                    hasLiked
                      ? 'bg-[#2962ff] text-white font-bold'
                      : 'bg-[#1E222D] border border-[#2A2E39] text-[#B2B5BE] hover:text-white'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{likes}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Large Chart Snapshot */}
          <div className="relative rounded-lg overflow-hidden border border-[#2A2E39] bg-[#1E222D]">
            <img src={idea.image} alt={idea.title} className="w-full max-h-[400px] object-cover" />
            <div className="absolute top-3 left-3 bg-[#0f131e]/90 backdrop-blur px-3 py-1 rounded text-xs font-mono flex items-center gap-1.5 border border-[#2A2E39] text-white">
              {idea.type === 'Long' ? (
                <TrendingUp className="w-4 h-4 text-[#089981]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#F23645]" />
              )}
              <span className="font-bold">{idea.type} Outlook</span>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white border-b border-[#2A2E39] pb-2">Analysis Breakdown</h3>
            <p className="text-sm text-[#dfe2f2] leading-relaxed whitespace-pre-line">
              {idea.fullAnalysis || idea.summary}
            </p>
          </div>

          {/* Comments Section */}
          <div className="border-t border-[#2A2E39] pt-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#2962ff]" />
              Community Discussion ({comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add your technical view or feedback..."
                className="flex-1 bg-[#1E222D] border border-[#2A2E39] rounded-lg px-4 py-2 text-sm text-white placeholder-[#B2B5BE] focus:outline-none focus:border-[#2962ff]"
              />
              <button
                type="submit"
                className="bg-[#2962ff] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#1f52e5] transition-colors flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>Post</span>
              </button>
            </form>

            {/* Comments List */}
            <div className="space-y-3 pt-2">
              {comments.map((c) => (
                <div key={c.id} className="bg-[#1E222D] p-3 rounded-lg border border-[#2A2E39] text-xs space-y-1">
                  <div className="flex justify-between items-center text-[#B2B5BE] font-mono">
                    <span className="font-bold text-white">{c.author}</span>
                    <span>{c.time}</span>
                  </div>
                  <p className="text-[#dfe2f2]">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
