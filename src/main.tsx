import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import ReactDom from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { store } from "../store";
import { Provider } from "react-redux";

ReactDom.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
