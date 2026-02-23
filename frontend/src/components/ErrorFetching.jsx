import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ErrorFetching = ({
  message = "Something went wrong.",
  redirectDelay = 3000,
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, redirectDelay);
    return () => clearTimeout(timer);
  }, [navigate, redirectDelay]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-md">
      <div className="relative flex flex-col items-center text-center rounded-2xl bg-white/10 backdrop-blur-lg ring-1 ring-white/20 shadow-2xl px-8 py-7">
        <div className="text-red-500 text-6xl mb-3" aria-hidden>
          ⚠️
        </div>
        <h2 className="text-white text-xl font-semibold mb-2">
          Error Fetching Data
        </h2>
        <p className="text-white/90 text-sm max-w-xs mb-4">{message}</p>
        <p className="text-white/70 text-xs italic">Redirecting to home…</p>
      </div>
    </div>
  );
};

export default ErrorFetching;
