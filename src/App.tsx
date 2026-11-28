import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ShortPage } from './pages/ShortPage';

const ObservatoryPage = lazy(() =>
  import('./pages/ObservatoryPage').then((m) => ({ default: m.ObservatoryPage }))
);

const Loader: React.FC = () => (
  <div className="min-h-screen bg-night text-bone flex flex-col items-center justify-center gap-3 p-6">
    <span className="font-mono text-xs tracking-[0.16em] uppercase text-fog">
      Tuning 88.6 MHz…
    </span>
    <a href="/short" className="font-mono text-xs text-bone/70 border-b border-bone/30 pb-0.5">
      Open /short instead
    </a>
  </div>
);

export const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={
          <Suspense fallback={<Loader />}>
            <ObservatoryPage />
          </Suspense>
        }
      />
      <Route path="/short" element={<ShortPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
