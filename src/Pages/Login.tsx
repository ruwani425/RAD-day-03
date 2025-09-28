import React from 'react'
import { useNavigation } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigation()

  const handleLogin = () => {
    navigate.
  }
  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login
