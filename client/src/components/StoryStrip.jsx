import { stories } from "../data/mockData.js";
import { Avatar } from "./Avatar.jsx";

export const StoryStrip = () => (
  <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <div className="flex gap-4 overflow-x-auto">
      {stories.map((story) => (
        <div key={story.id} className="min-w-[72px] text-center">
          <div className="mx-auto mb-2 w-fit rounded-full bg-gradient-to-br from-brand-400 to-orange-400 p-[2px]">
            <div className="rounded-full bg-white p-[2px] dark:bg-slate-900">
              <Avatar src={story.avatarUrl} alt={story.username} size="lg" />
            </div>
          </div>
          <p className="truncate text-xs font-medium">{story.username}</p>
        </div>
      ))}
    </div>
  </section>
);
