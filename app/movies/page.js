import React, { Suspense } from "react";
import Sidebar from "../components/Sidebar";
import AllMovies from "../components/AllMovies";
import Spinner from "../components/Spinner";

const Movies = () => {
  return (
    <div className="shell grid grid-cols-1 gap-8 py-10 md:grid-cols-genres-main md:gap-12">
      {/* Genre and page live in the URL (?genre=&page=), read with useSearchParams */}
      <Suspense fallback={null}>
        <aside>
          <Sidebar />
        </aside>
        <AllMovies />
      </Suspense>
    </div>
  );
};

export default Movies;
