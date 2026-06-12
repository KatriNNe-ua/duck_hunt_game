
import { createRoot } from 'react-dom/client'
import './sass/style.scss'
import App from './App.jsx'
import store from './redux/store/index.js';
import { Provider } from "react-redux";


createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
