import { useEffect, useState } from "react";
import { PostCard } from "../components/PostCard.jsx";
import { StoryStrip } from "../components/StoryStrip.jsx";
import { posts as seedPosts } from "../data/mockData.js";

export const HomePage = () => {
  const [items, setItems] = useState(seedPosts);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;
      if (nearBottom) {
        setItems((current) => (current.length > 5 ? current : [...current, ...seedPosts]));
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="space-y-6">
      <StoryStrip />
      {items.map((post, index) => (
        <PostCard key={`${post.id}-${index}`} post={post} />
      ))}
    </div>
  );
};
