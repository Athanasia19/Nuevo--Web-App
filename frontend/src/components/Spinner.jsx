const Spinner = ({
  text = "Loading…",
  fullScreen = true,
  gifSrc = "/assets/gif/spinner.gif",
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        fullScreen ? "fixed inset-0 z-[9999]" : "absolute inset-0",
        "flex items-center justify-center",
        "bg-black/40 backdrop-blur-md",
      ].join(" ")}
    >
      <div className="relative flex flex-col items-center rounded-2xl bg-white/10 backdrop-blur-lg ring-1 ring-white/20 shadow-2xl px-7 py-6">
        <img
          src={gifSrc}
          alt="Loading"
          className="w-28 h-28 md:w-36 md:h-36 rounded-xl object-contain drop-shadow-xl"
          fetchPriority="high"
          decoding="async"
        />
        {text ? (
          <p className="mt-4 text-white/90 text-sm md:text-base font-medium tracking-wide">
            {text}
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default Spinner;
