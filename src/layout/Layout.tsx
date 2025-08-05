import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header';

export default function Layout() {

    const location = useLocation();

    const hideLayout = location.pathname === "/"

  return (
    <>
    {!hideLayout && <Header/>}
    <Outlet/>
    </>
  )
}
