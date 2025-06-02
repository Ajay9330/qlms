import React from "react";
import { selectIsSidebarOpen } from "../appstore/slices/uiSlice";
import { useSelector } from "react-redux";
import { Header } from "../components/Header";
import { SideBar } from "../components/Sidebar";
import { Outlet } from "react-router";
<<<<<<< HEAD
const Layout = () => {
    const isopen = useSelector(selectIsSidebarOpen);
=======
import { selectIsProfileCompleted } from "../appstore/slices/authSlice";
const Layout = () => {
    const isopen = useSelector(selectIsSidebarOpen);
    const isProfileCompleted=useSelector(selectIsProfileCompleted)
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
  return (
    <div className="h-screen w-screen">
      <Header />
      <main className="flex h-[calc(100vh-60px)]">
<<<<<<< HEAD
=======
        { isProfileCompleted &&
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
        <div
          className={`absolute bg-base-100 overflow-hidden md:static w-44 transition-all h-[calc(100vh-60px)] border-[1px_1px_0px_0px]  border-r-[1px] border-t-[1px] border-zinc-600 ${
            !isopen && " -translate-x-44 md:translate-x-0 md:w-12"
          }`}
        >
          <SideBar />
        </div>
<<<<<<< HEAD
        <div className=" flex-1 bg-base-300">
=======
        }
        <div className="  overflow-auto flex-1 bg-base-300">
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
