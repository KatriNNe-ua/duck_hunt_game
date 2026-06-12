import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Fallback from "../components/Fallback";

function MainLayout() {


  return (
    <div className="wrapper">
      <main className="main">
        <div className="main__bg">
          <img
            src="/image/duck_bg.webp"
            alt="Picturesque landscape with a path and a serene view of the lake"
          />
        </div>
        <Suspense fallback={<Fallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

export default MainLayout;
