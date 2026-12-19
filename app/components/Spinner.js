import React from "react";
import ClipLoader from "react-spinners/ClipLoader";

const Spinner = ({ loading = true }) => {
  return (
    <div className="grid place-items-center py-16">
      <ClipLoader color="#F5B83D" loading={loading} size={48} aria-label="Loading" />
    </div>
  );
};

export default Spinner;
