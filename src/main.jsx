// main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import Header from './Componets/header/header'
import Footer from './Componets/footer/Footer'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider, Routes } from 'react-router-dom'
import Home from './Componets/home/Home'
import About from './Componets/about/About'
import Contect from './Componets/contact/Contact'
import Contact from './Componets/contact/Contact'
import User from './Componets/user/User'
import Github from './Componets/github/Github'
import Login from './Componets/login/Login'
import Form from './Componets/form/Form'  


// they both will do the same thing, but the first one is more readable and maintainable
// const route = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [{
//       path: '',
//       element: <Home />
//     }, {
//       path: 'about',
//       element: <About />
//     }, {
//       path: "contact",
//       element: <Contect />
//     }]
//   }
// ]) 


//  // Using createRoutesFromElements for better readability and maintainability
const route = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="user/:id" element={<User />} />
      <Route path="github" element={<Github />} />
      <Route path="login" element={<Login />} />
      <Route path="form" element={<Form />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={route} />
  </React.StrictMode>
)
