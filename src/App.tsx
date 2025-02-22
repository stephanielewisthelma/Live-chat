import { Route, Routes } from 'react-router-dom';
import './App.css'
import OnboardingPage from './pages/OnboardingPage';
import ChatRoom from './pages/ChatRoom';
import SocketChat from './components/SocketTest';
import { Toaster } from 'sonner';
import VerifyOtp from './pages/VerifyOtp';
import Login from './pages/Login';


function App() {

  return (
    <>
      <Toaster position='top-right' richColors theme='dark'/>
      <Routes>
        <Route path='/' element={<OnboardingPage/>} />
        <Route path='/verify' element={<VerifyOtp/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/chatroom' element={<ChatRoom/>} />
        <Route path='/test' element={<SocketChat/>} />
      </Routes>
    </>
  )
}

export default App;
