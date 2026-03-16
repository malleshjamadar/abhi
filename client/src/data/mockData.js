export const demoCurrentUser = {
  id: "1",
  username: "thea.codes",
  fullName: "Thea Morgan",
  avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  bio: "Frontend engineer and travel photographer."
};

export const stories = [
  { id: "s1", username: "nina", avatarUrl: demoCurrentUser.avatarUrl },
  { id: "s2", username: "omar", avatarUrl: demoCurrentUser.avatarUrl },
  { id: "s3", username: "luca", avatarUrl: demoCurrentUser.avatarUrl }
];

export const posts = [
  {
    id: "p1",
    username: "nina.design",
    location: "Goa, India",
    avatarUrl: demoCurrentUser.avatarUrl,
    mediaUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80",
    caption: "Sunset edits and coconut water. #travel #sunset",
    likes: 842,
    comments: 29,
    createdAt: "2h"
  },
  {
    id: "p2",
    username: "arjun.moves",
    location: "Bengaluru",
    avatarUrl: demoCurrentUser.avatarUrl,
    mediaUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
    caption: "Sketchbook to shipped product in one week. #design #buildinpublic",
    likes: 491,
    comments: 18,
    createdAt: "4h"
  }
];

export const conversations = [
  { id: "c1", name: "Nina", lastMessage: "Sent you the Lightroom preset.", time: "5m" },
  { id: "c2", name: "Arjun", lastMessage: "Need feedback on the reel cover.", time: "18m" }
];

export const notifications = [
  { id: "n1", text: "nina.design liked your post", time: "3m" },
  { id: "n2", text: "omar followed you", time: "12m" }
];

export const trendingTags = ["#streetstyle", "#monsoonvibes", "#buildinpublic", "#dailygrind"];
