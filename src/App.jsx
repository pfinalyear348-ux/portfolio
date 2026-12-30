import { useLayoutEffect } from "react";
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Home from "./pages/Home";
import ProjectDetailModal from "./components/projects/ProjectDetailModal";
import ProjectDetailRouter from "./components/projects/ProjectDetailRouter";

// Component untuk scroll ke atas setiap kali route berubah
function ScrollToTop() {
  const location = useLocation();
  const navType = useNavigationType();
  const { pathname, search } = location;
  const isProjectModal =
    pathname.startsWith('/projects/') &&
    location.state?.backgroundLocation;

  // useLayoutEffect untuk memastikan scroll terjadi SEBELUM render
  useLayoutEffect(() => {
    // Prevent scroll reset on POP (back button) actions
    if (navType === "POP") return;

    // Cek apakah ada query param scrollTo
    const params = new URLSearchParams(search);
    const hasScrollTo = params.get('scrollTo');

    // Jika modal project di atas home, biarkan state scroll home tetap aktif
    if (isProjectModal) {
      return;
    }

    // Jika navigasi ke halaman project fallback (bukan modal), mulai dari atas
    if (pathname !== '/') {
      window.scrollTo(0, 0);
    } else {
      // Home page logic
      // Kembalikan smooth scroll behavior untuk home page
      if (document.documentElement) {
        document.documentElement.style.scrollBehavior = '';
      }
      if (document.body) {
        document.body.style.scrollBehavior = '';
      }

      // JANGAN scroll ke atas jika ada query param scrollTo
      // Biarkan Home.jsx yang handle scroll ke project card
      if (!hasScrollTo) {
        // Scroll to top only when there is no scrollTo query param
        window.scrollTo(0, 0);
      }
    }

  }, [pathname, search, isProjectModal, navType]);

  return null;
}

export default function App() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <>
      <ScrollToTop />
      <Analytics /> {/* Counts visitors and page views in Vercel */}
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetailRouter />} />
        <Route path="*" element={<ProjectDetailRouter />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetailModal />} />
        </Routes>
      )}
    </>
  );
}
