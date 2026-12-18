import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/figtree'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/index.css'
import App from './App'
import ExplicitFilterProvider from './context/ExplicitFilterProvider'
import ThemeProvider from './context/ThemeProvider'
import { store } from './store/index'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <ExplicitFilterProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ExplicitFilterProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
