import { useState, useEffect } from 'react';
import { parseRoute, Route } from './router';
import LandingPage from './pages/LandingPage';
import SeasonPage from './pages/SeasonPage';
import CatalogPage from './pages/CatalogPage';

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute(window.location.hash));

  useEffect(() => {
    const handler = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  if (route.type === 'season') return <SeasonPage season={route.season} />;
  if (route.type === 'catalog') {
    return (
      <CatalogPage
        season={route.season}
        city={route.city}
        date={route.date}
        dateEnd={route.dateEnd}
        dateMode={route.dateMode}
        hourStart={route.hourStart}
        hourEnd={route.hourEnd}
        activity={route.activity}
        people={route.people}
        capacity={route.capacity}
        size={route.size}
        comfortClass={route.comfortClass}
        typeFilter={route.typeFilter}
        offerType={route.offerType}
        group={route.group}
        subcategory={route.subcategory}
      />
    );
  }
  return <LandingPage />;
}

