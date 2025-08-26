import { createBrowserRouter, useParams } from 'react-router'
import App from '@/App'
import HomeView from '@/views/HomeView'
import ContractView from '@/views/ContractView'

function NotFound () {
  return (
    <div style={{ textAlign: 'center', padding: '60px 0', color: '#888', fontSize: 20 }}>
      404 未找到页面
    </div>
  )
}

// 包装一层，只有 contractName 为 agreement 或 privacy 时才渲染 ContractView，否则 404
function ContractRouteGuard () {
  const { contractName } = useParams()
  if (contractName === 'agreement' || contractName === 'privacy') {
    return <ContractView />
  }
  return <NotFound />
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeView />
      },
      {
        path: '/contracts/:contractName',
        element: <ContractRouteGuard />
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
])

export {
  router
}
