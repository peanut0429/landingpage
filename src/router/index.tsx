import { createBrowserRouter } from 'react-router'
import App from '@/App'
import HomeView from '@/views/HomeView'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeView />
      }
    ]
  }
])

export {
  router
}
