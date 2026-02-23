import "./styles/global.css";
import { HashRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import store from "./store/store";
import ReactQueryWrapper from "./components/react-query/ReactQueryWrapper";
import MainRoutes from "./routes/MainRoutes";

const App = () => {
  return (
    <Provider store={store}>
      <ReactQueryWrapper>
        <Router>
          <MainRoutes />
          <Toaster
            position="top-right"
            gutter={12}
            containerClassName="mt-5 sm:mt-20 mr-2"
            toastOptions={{
              duration: 3000,
              style: {
                background: "transparent",
                boxShadow: "none",
                padding: 0,
              },
            }}
          />
        </Router>
      </ReactQueryWrapper>
    </Provider>
  );
};

export default App;
