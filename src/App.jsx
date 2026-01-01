import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from "./components/Layout/Layout";
import Home from './components/Home/Home';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Portfolio from './components/Portfolio/Portfolio';
import Error from './components/Error/Error'
import "./App.css";


export default function App() {
  const routers = createBrowserRouter([
    {path:"/",element:<Layout/>,children:[
      {path:'/',element:<Home/>},
      {path:'/home',element:<Home/>},
      {path:'/about',element:<About/>},
      {path:'/portfolio',element:<Portfolio/>},
      {path:'/contact',element:<Contact/>},
      {path:'/error',element:<Error/>}
    ]}
  ])
  return (
    <>
    <RouterProvider router={routers}/>
    </>
  )
}
