import { Heart, MessageCircle, Send } from "lucide-react";
import { Avatar } from "./Avatar.jsx";

export const PostCard = ({ post }) => (
  <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-center gap-3 px-5 py-4">
      <Avatar src={post.avatarUrl} alt={post.username} />
      <div>
        <h3 className="text-sm font-semibold">{post.username}</h3>
        <p className="text-xs text-slate-500">{post.location}</p>
      </div>
      <span className="ml-auto text-xs text-slate-400">{post.createdAt}</span>
    </div>
    <img src={post.mediaUrl} alt={post.caption} className="h-[420px] w-full object-cover" />
    <div className="space-y-4 px-5 py-4">
      <div className="flex items-center gap-4">
        <button type="button" className="transition hover:scale-110"><Heart size={20} /></button>
        <button type="button" className="transition hover:scale-110"><MessageCircle size={20} /></button>
        <button type="button" className="transition hover:scale-110"><Send size={20} /></button>
      </div>
      <p className="text-sm font-semibold">{post.likes} likes</p>
      <p className="text-sm text-slate-700 dark:text-slate-200">
        <span className="mr-2 font-semibold">{post.username}</span>
        {post.caption}
      </p>
      <button type="button" className="text-sm text-slate-500">
        View all {post.comments} comments
      </button>
    </div>
  </article>
);
