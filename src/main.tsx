import { StrictMode, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createHashHistory, createRootRoute, createRoute, createRouter, lazyRouteComponent, Link, Outlet, RouterProvider, useLocation,
} from '@tanstack/react-router';
import { Glossary } from './content/glossary';
import { Overview, RoadmapPage } from './content/overview';
import { chapters } from './content/navigation';
import './styles.css';

function Shell() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef({ pathname, hash });
  useEffect(() => {
    const entry = chapters.find(({ to }) => to === pathname);
    const title = entry?.title ?? { '/roadmap': 'Learning roadmap', '/glossary': 'Glossary' }[pathname];
    document.title = title ? `${title} · ML Workbench` : 'ML Workbench — Machine learning from first principles';
    const changed = pathname !== previous.current.pathname || hash !== previous.current.hash;
    previous.current = { pathname, hash };
    if (changed && !hash) {
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const navigation = <>
    <Link to="/" activeOptions={{ exact: true }} className="nav-overview">Overview</Link>
    {['Foundations', 'Classical ML', 'Laboratory'].map((group) => <div className="nav-group" key={group}>
      <p>{group}</p>
      {chapters.filter((chapter) => chapter.group === group).map(({ to, title, number }) =>
        <Link to={to} key={to}><span className="nav-number">{number}</span>{title}</Link>)}
    </div>)}
    <div className="nav-group"><p>Reference</p><Link to="/glossary">Glossary</Link><Link to="/roadmap">Learning roadmap</Link></div>
  </>;

  return <>
    <a className="skip" href="#main" onClick={(event) => {
      event.preventDefault();
      main.current?.focus();
    }}>Skip to content</a>
    <header className="masthead">
      <Link to="/" className="brand"><svg aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" />
        <path d="M7 23V9m0 14h18m-14-4 5-6 4 3 5-6" /></svg>ML Workbench</Link>
      <p>Machine learning from first principles.</p>
      <span className="edition">01 / Foundations</span>
    </header>
    <div className="layout">
      <aside className="sidebar">
        <nav className="desktop-nav" aria-label="Curriculum">{navigation}</nav>
        <details className="mobile-nav" key={pathname}><summary>Curriculum navigation</summary>
          <nav aria-label="Curriculum">{navigation}</nav>
        </details>
      </aside>
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
        <footer><span>ML Workbench</span><Link to="/roadmap">Learning roadmap</Link></footer>
      </main>
    </div>
  </>;
}

const rootRoute = createRootRoute({
  component: Shell,
  notFoundComponent: () => <div className="reading"><h1>Page not found</h1><p><Link to="/">Return to the learning sequence</Link></p></div>,
});

const loadLessons = () => import('./content/lessons');
const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: '/', component: Overview }),
  createRoute({ getParentRoute: () => rootRoute, path: '/models', component: lazyRouteComponent(loadLessons, 'ModelsLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/statistics', component: lazyRouteComponent(loadLessons, 'StatisticsLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/regression', component: lazyRouteComponent(loadLessons, 'RegressionLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/loss', component: lazyRouteComponent(loadLessons, 'LossLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/gradient', component: lazyRouteComponent(loadLessons, 'GradientLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/experiments', component: lazyRouteComponent(loadLessons, 'ExperimentsLesson') }),
  createRoute({ getParentRoute: () => rootRoute, path: '/glossary', component: Glossary }),
  createRoute({ getParentRoute: () => rootRoute, path: '/roadmap', component: RoadmapPage }),
] as const;

const router = createRouter({ routeTree: rootRoute.addChildren(routes), history: createHashHistory() });

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

const container = document.getElementById('root');
if (!container) throw new Error('Missing application root.');
createRoot(container).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
