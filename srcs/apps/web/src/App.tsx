import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './utils/i18n';

import LoginScreen from "./pages/LoginScreen"
import PageNotFound from "./pages/PageNotFound"


const route = createBrowserRouter([
  {path: "/", element: <LoginScreen />},
  {path: "*", element: <PageNotFound />}
])

function App() {
  return (
    <RouterProvider router={route} />
  )
}

export default App
