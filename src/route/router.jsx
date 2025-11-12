import React from 'react';


import { createBrowserRouter } from "react-router";
import HomeLayout from '../layout/HomeLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';


const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout/>,
    children:[
        {
            index:true,Component:Home
        },
        {
          path:'/login',
          Component:Login,
        },
        {
          path:'/register',
          Component:Register
        }
    ]
  },
]);


export default router;