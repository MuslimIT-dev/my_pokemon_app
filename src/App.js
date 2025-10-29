import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import './App.css';

// pages
import DashboardLayout from './pages/layouts/DashboardLayout';

const Pokemons = lazy(() => import('./pages/pokemons/pokemons'));
const SoonPage = lazy(() => import('./pages/comingSoon/soon'));
const NotFound = lazy(() => import('./pages/notFound/notFound'));

const AboutP = lazy(() => import('./pages/about/about'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
        <Routes>
            <Route path="/" element={<DashboardLayout />}>
                <Route index element={<Pokemons />}/>
                <Route path="/species" element={<SoonPage />}/>
                <Route path="/move" element={<SoonPage />}/>
                <Route path="/ability" element={<SoonPage />}/>
                <Route path="/type" element={<SoonPage />}/>
                <Route path="/region" element={<SoonPage />}/>
                <Route path="/item" element={<SoonPage />}/>
                <Route path="/stadium" element={<SoonPage />}/>
                <Route path="*" element={<NotFound/>}/>

                <Route path="/about/:id" element={<AboutP />}/>
            </Route>
        </Routes>
    </Suspense>
  );
}

export default App;
