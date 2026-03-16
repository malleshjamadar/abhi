import { Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout.jsx";
import { AuthPage } from "./pages/AuthPage.jsx";
import { CreatePostPage } from "./pages/CreatePostPage.jsx";
import { ExplorePage } from "./pages/ExplorePage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { MessagesPage } from "./pages/MessagesPage.jsx";
import { NotificationsPage } from "./pages/NotificationsPage.jsx";
import { ProfilePage } from "./pages/ProfilePage.jsx";

const PlaceholderPage = ({ title, description }) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <h2 className="text-2xl font-semibold">{title}</h2>
    <p className="mt-3 text-sm text-slate-500">{description}</p>
  </section>
);

export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/search" element={<PlaceholderPage title="Search" description="Wire this page to the explore search endpoint and recent queries." />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/create" element={<CreatePostPage />} />
        <Route path="/profile/:username" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}
