import toast from "react-hot-toast";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaInfoCircle,
} from "react-icons/fa";

const baseStyle = `
  flex items-center gap-3 px-4 py-3 rounded-md shadow-lg text-white font-medium
`;

const icons = {
  success: <FaCheckCircle className="text-green-400 text-xl" />,
  error: <FaTimesCircle className="text-red-400 text-xl" />,
  warning: <FaExclamationTriangle className="text-yellow-400 text-xl" />,
  info: <FaInfoCircle className="text-blue-400 text-xl" />,
};

const bgColors = {
  success: "bg-green-600",
  error: "bg-red-600",
  warning: "bg-yellow-600",
  info: "bg-blue-600",
};

const showToast = (type, message) => {
  toast.custom(
    <div className={`${baseStyle} ${bgColors[type]}`}>
      {icons[type]}
      <span>{message}</span>
    </div>,
    {
      duration: 3000,
      position: "top-right",
    }
  );
};

// ✅ Export a simple, reusable Toast object
const Toast = {
  success: (msg) => showToast("success", msg),
  error: (msg) => showToast("error", msg),
  warning: (msg) => showToast("warning", msg),
  info: (msg) => showToast("info", msg),
};

export default Toast;
