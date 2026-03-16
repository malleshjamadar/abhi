import { posts } from "../data/mockData.js";

export const ExplorePage = () => (
  <section className="space-y-6">
    <div>
      <h2 className="text-3xl font-semibold">Explore</h2>
      <p className="mt-2 text-sm text-slate-500">Search users, hashtags, and trending posts.</p>
    </div>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {posts.concat(posts).map((post, index) => (
        <img
          key={`${post.id}-grid-${index}`}
          src={post.mediaUrl}
          alt={post.caption}
          className="aspect-square w-full rounded-3xl object-cover"
        />
      ))}
    </div>
  </section>
);
