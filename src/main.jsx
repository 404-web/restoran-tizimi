import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import { ThemeProvider } from "./context/ThemeContext";
import { RoleProvider } from "./context/RoleContext";
import { ToastProvider } from "./context/ToastContext";
import { OnlineProvider } from "./context/OnlineContext";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <RoleProvider>
          <OnlineProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </OnlineProvider>
        </RoleProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
