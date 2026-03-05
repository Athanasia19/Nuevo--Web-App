import { useNavigate } from "react-router-dom";

const STATUS_DETAILS = {
  401: {
    title: "401 - Unauthorized",
    message: "You must be logged in to access this page.",
    redirectTo: "/login",
  },
  403: {
    title: "403 - Forbidden",
    message: "You do not have permission to view this page.",
    redirectTo: "/",
  },
  404: {
    title: "404 - Not Found",
    message: "The page you're looking for doesn't exist.",
    redirectTo: "/",
  },
  default: {
    title: "Something Went Wrong",
    message: "An unexpected error occurred. Please try again later.",
    redirectTo: "/",
  },
};

const StatusPage = ({ status }) => {
  const navigate = useNavigate();
  const info = STATUS_DETAILS[status] || STATUS_DETAILS.default;

  const buttonLabel =
    info.redirectTo === "/login"
      ? "Go Back to Login"
      : info.redirectTo === "/"
        ? "Go Back to Home"
        : "Go Back";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-red-600">{info.title}</h1>
      <p className="mt-4 text-gray-600">{info.message}</p>

      <button
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => navigate(info.redirectTo)}
      >
        {buttonLabel}
      </button>
    </div>
  );
};

export default StatusPage;
