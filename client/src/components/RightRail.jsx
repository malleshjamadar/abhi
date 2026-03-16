import { notifications, trendingTags } from "../data/mockData.js";
import { ThemeToggle } from "./ThemeToggle.jsx";

export const RightRail = () => (
  <aside className="sticky top-6 hidden h-fit space-y-6 xl:block">
    <div className="flex justify-end">
      <ThemeToggle />
    </div>
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-sm font-semibold">Trending tags</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {trendingTags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium dark:bg-slate-800">
            {tag}
          </span>
        ))}
      </div>
    </section>
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-sm font-semibold">Recent activity</h2>
      <div className="mt-4 space-y-3">
        {notifications.map((item) => (
          <div key={item.id} className="rounded-2xl bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/70">
            <p>{item.text}</p>
            <span className="text-xs text-slate-400">{item.time}</span>
          </div>
        ))}
      </div>
    </section>
  </aside>
);
