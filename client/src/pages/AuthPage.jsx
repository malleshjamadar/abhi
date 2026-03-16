export const AuthPage = () => (
  <div className="mx-auto grid min-h-screen max-w-5xl items-center gap-10 px-4 py-8 md:grid-cols-2">
    <section className="hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-orange-400 to-pink-500 p-10 text-white shadow-soft md:block">
      <h1 className="text-5xl font-semibold leading-tight">Share moments that deserve a second look.</h1>
      <p className="mt-6 max-w-md text-sm text-white/80">
        SnapNest gives creators a modern social experience with posts, stories, messaging, and elegant profile management.
      </p>
    </section>
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-3xl font-semibold">Welcome back</h2>
      <p className="mt-2 text-sm text-slate-500">Sign in or create an account.</p>
      <form className="mt-8 space-y-4">
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" placeholder="Email" />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" placeholder="Password" type="password" />
        <button type="button" className="w-full rounded-2xl bg-brand-500 px-4 py-3 font-medium text-white">
          Continue
        </button>
      </form>
    </section>
  </div>
);
