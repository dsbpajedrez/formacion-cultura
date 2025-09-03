import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "antd/dist/antd.css";

// Redux
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { BrowserRouter as Router, HashRouter } from "react-router-dom";
import TemplateProvider from "./utils/template_context";

ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <Router basename="estimuloscultura">
        <TemplateProvider>
          <App />
        </TemplateProvider>
      </Router>
    </Provider>
  </React.StrictMode>,
  document.getElementById("root")
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();