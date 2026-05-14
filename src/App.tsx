import './App.css'
import { useSelector } from "react-redux";
import { type RootState } from "./app/store";
import Navbar from './components/Navbar'
import Login from './components/Login'
import Profile from './components/Profile'
import Dashboard from './components/Dashboard'

function App() {

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  
  return (
    <div>
      <Navbar />

      {!isAuthenticated ? (
        <Login />
      ) : (
        <>
          <Dashboard />
          <Profile />
        </>
      )}
    </div>
  )
}

export default App
