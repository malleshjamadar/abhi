import { notifications } from "../data/mockData.js";

export const NotificationsPage = () => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-2xl font-semibold">Notifications</h2>
    <div className="mt-6 space-y-3">
      {notifications.map((item) => (
        <div key={item.id} className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
          <p className="font-medium">{item.text}</p>
          <span className="text-sm text-slate-400">{item.time}</span>
        </div>
      ))}
    </div>
  </section>
);
