import { useAuth } from "../context/AuthContext.jsx";
import { Avatar } from "../components/Avatar.jsx";

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <Avatar src={user.avatarUrl} alt={user.username} size="lg" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl font-semibold">{user.username}</h2>
              <button type="button" className="rounded-2xl bg-brand-500 px-4 py-2 text-sm font-medium text-white">
                Edit profile
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-500">{user.bio}</p>
            <div className="mt-4 flex gap-6 text-sm">
              <span><strong>58</strong> posts</span>
              <span><strong>2.4k</strong> followers</span>
              <span><strong>380</strong> following</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={index} className="aspect-square rounded-3xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
    </section>
  );
};
