import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import IntroPreloader from './IntroPreloader';
import CosmicBackdrop from './CosmicBackdrop';

function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-black text-white">
      <IntroPreloader />
      <CosmicBackdrop />
      <Header />
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default Layout;
