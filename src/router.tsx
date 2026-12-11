import { createBrowserRouter } from 'react-router';
import { AppShell } from './components/layout/AppShell';
import Home from './pages/home/Home';
import NotFound from './pages/NotFound';

/*
  Routes. The homepage loads eagerly; every dedicated page is its own chunk.
  GitHub Pages serves a static copy of index.html at each of these paths
  (see scripts/postbuild.ts), so deep links and refreshes always resolve.
*/
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => {
  const mod = await load();
  return { Component: mod.default };
};

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    HydrateFallback: () => null,
    children: [
      { index: true, Component: Home },
      { path: 'research', lazy: page(() => import('./pages/research/ResearchPage')) },
      { path: 'achievements', lazy: page(() => import('./pages/achievements/AchievementsPage')) },
      { path: 'robotics', lazy: page(() => import('./pages/robotics/RoboticsPage')) },
      { path: 'media', lazy: page(() => import('./pages/media/MediaPage')) },
      { path: 'creative', lazy: page(() => import('./pages/creative/CreativePage')) },
      { path: 'creative/writing/:slug', lazy: page(() => import('./pages/creative/WritingReader')) },
      { path: 'contact', lazy: page(() => import('./pages/contact/ContactPage')) },
      { path: '*', Component: NotFound },
    ],
  },
]);
