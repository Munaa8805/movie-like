const Marquee = ({ lines }) => {
  return (
    <div className="marquee mx-auto w-full max-w-3xl rounded-sm px-4 py-4 sm:px-8">
      <div className="marquee-bulbs" aria-hidden="true" />
      <div className="my-5 flex flex-col items-center gap-2" aria-label={lines.join(" ")} role="img">
        {lines.map((line) => (
          <div key={line} className="flex flex-wrap justify-center gap-1 sm:gap-1.5">
            {line.split("").map((char, i) =>
              char === " " ? (
                <span key={i} className="w-3 sm:w-5" />
              ) : (
                <span
                  key={i}
                  className="marquee-tile grid h-10 w-7 place-items-center text-3xl sm:h-16 sm:w-11 sm:text-5xl"
                >
                  {char}
                </span>
              )
            )}
          </div>
        ))}
      </div>
      <div className="marquee-bulbs" aria-hidden="true" />
    </div>
  );
};

export default Marquee;
