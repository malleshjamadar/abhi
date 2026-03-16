export const CreatePostPage = () => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-2xl font-semibold">Create a post</h2>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <div className="flex aspect-square items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950">
        Upload image or short video
      </div>
      <div className="space-y-4">
        <textarea
          rows="8"
          placeholder="Write a caption and hashtags"
          className="w-full rounded-3xl border border-slate-200 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950"
        />
        <input
          type="text"
          placeholder="Location"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950"
        />
        <button type="button" className="rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white">
          Publish
        </button>
      </div>
    </div>
  </section>
);
