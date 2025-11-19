import { Outlet } from "react-router-dom";

import TopContactBar from "./TopContactBar";

import Navbar from "./Navbar";

import Footer from "./Footer";

function RootLayout() {
  return (
    <main className="bg-white min-h-screen">
      
      <TopContactBar />
      <Navbar />
      <section>
        <Outlet />
      </section>
      <Footer />
    </main>
  );
}

export default RootLayout;
