import React from 'react'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import TransactionCard from './components/TransactionCard'
import  Dashboard  from './pages/Dashboard'
import Deposit from './pages/Deposit'
import Login from './pages/Login'
import  Mycard  from './pages/Mycard'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Transactions from './pages/Transactions'
import Transfer from './pages/Transfer'
import VerifyDeposit from './pages/VerifyDeposit'
import { BrowserRouter , Routes,Route } from 'react-router-dom'
const App = () => {
  return (
    <BrowserRouter>
       <Header/>
         <Routes>
          <Route path='/' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
          <Route path='/deposit' element={<ProtectedRoute><Deposit/></ProtectedRoute>}/>
          <Route path='/card' element={<ProtectedRoute><Mycard/></ProtectedRoute>}/>
          <Route path='/notifications' element={<ProtectedRoute><Notifications/></ProtectedRoute>}/>
          <Route path='/transactionCard' element={<ProtectedRoute><TransactionCard/></ProtectedRoute>}/>
          <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
          <Route path='/transactions' element={<ProtectedRoute><Transactions/></ProtectedRoute>}/>
          <Route path='/Transfer' element={<ProtectedRoute><Transfer/></ProtectedRoute>}/>
          <Route path='/verifyDeposit' element={<ProtectedRoute><VerifyDeposit/></ProtectedRoute>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
         </Routes>
    
    </BrowserRouter>
  )
}

export default App