import { Route, Routes } from 'react-router-dom';
import './App.css'
import OnboardingPage from './components/OnboardingPage';
import ChatRoom from './components/ChatRoom';

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<OnboardingPage/>} />
        <Route path='/chatroom' element={<ChatRoom/>} />
      </Routes>
    </>
  )
}

export default App;
