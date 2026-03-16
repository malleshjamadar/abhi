import { conversations } from "../data/mockData.js";

export const MessagesPage = () => (
  <section className="grid gap-6 md:grid-cols-[320px_minmax(0,1fr)]">
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-semibold">Messages</h2>
      <div className="mt-4 space-y-3">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            type="button"
            className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-left dark:bg-slate-800"
          >
            <div>
              <p className="font-medium">{conversation.name}</p>
              <p className="text-sm text-slate-500">{conversation.lastMessage}</p>
            </div>
            <span className="text-xs text-slate-400">{conversation.time}</span>
          </button>
        ))}
      </div>
    </div>
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-semibold">Nina</h3>
      <div className="mt-6 space-y-3">
        <div className="max-w-xs rounded-2xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-800">
          Sent you the Lightroom preset.
        </div>
        <div className="ml-auto max-w-xs rounded-2xl bg-brand-500 px-4 py-3 text-sm text-white">
          Thank you. I will use it on the reel cover.
        </div>
      </div>
      <form className="mt-6 flex gap-3">
        <input
          type="text"
          placeholder="Send a message"
          className="flex-1 rounded-2xl border border-slate-200 bg-transparent px-4 py-3 outline-none dark:border-slate-800"
        />
        <button type="button" className="rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white">
          Send
        </button>
      </form>
    </div>
  </section>
);
