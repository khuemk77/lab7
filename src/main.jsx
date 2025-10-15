import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "@asgardeo/auth-react"


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider
    config={ {
            signInRedirectURL: "https://myapp.io/login",
            signOutRedirectURL: "https://myapp.io/login",
            clientID: "g1tuWUHgXRNDOYue8yohTrZf91ca",
            baseUrl: "https://api.asgardeo.io/t/orgsaowu",
            scope: [ "openid","profile" ]
        } }>
      <App />
    </AuthProvider>
  </StrictMode>,
)
