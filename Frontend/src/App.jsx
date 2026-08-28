import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import {
  Toaster
} from 'react-hot-toast'

import Authentication from './Component/Authentication'
import Dashboard from './Component/Dashboard'
import PrivateRoute from './Component/private_route'
import Cashier from './Component/Cashier'


function App() {

  return (

    <>

      {/* GLOBAL ALERTS */}

      <Toaster
        position="top-right"

        toastOptions={{
          duration: 3000,

          style: {
            borderRadius: '12px',
            padding: '13px 16px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#334155',
            background: '#ffffff',
            boxShadow:
              '0 12px 35px rgba(15, 23, 42, 0.12)'
          },

          success: {
            iconTheme: {
              primary: '#059669',
              secondary: '#ffffff'
            }
          },

          error: {
            iconTheme: {
              primary: '#dc2626',
              secondary: '#ffffff'
            }
          }
        }}
      />


      <Routes>

        <Route path="/" element={ <Authentication /> } />
        <Route path="/dashboard" element={ <PrivateRoute><Dashboard /></PrivateRoute> } />
        <Route path="/cashier" element={ <PrivateRoute><Cashier /></PrivateRoute>}/>
        <Route path="*" element={ <Navigate to="/" replace />} />
        

      </Routes>

    </>
  )
}


export default App