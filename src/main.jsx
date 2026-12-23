import {hydrateRoot,createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import App from './App'
import './styles/index.css'
const el=document.getElementById('root'),app=<BrowserRouter><App/></BrowserRouter>
el.dataset.path===location.pathname.replace(/(.)\/$/,'$1')?hydrateRoot(el,app):createRoot(el).render(app)
