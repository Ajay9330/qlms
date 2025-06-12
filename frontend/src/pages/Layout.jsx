import React from "react";
import {  selectIsSidebarOpen } from "../appstore/slices/uiSlice";
import { useSelector } from "react-redux";
import { Header } from "../components/common/Header";
import { SideBar } from "../components/common/Sidebar";
import { Outlet } from "react-router";
import { selectIsProfileCompleted } from "../appstore/slices/authSlice";
const Layout = () => {
    const isopen = useSelector(selectIsSidebarOpen);
    const isProfileCompleted=useSelector(selectIsProfileCompleted);
  return (
    <div className={"h-screen w-screen"}>
      <Header />
      <main className="flex h-[calc(100vh-60px)]">
        { isProfileCompleted &&
        <div
          className={`absolute  z-10  md:static w-44 transition-all h-[calc(100vh-60px)] border-[1px_1px_0px_0px]  border-r-[1px] border-t-[1px] border-zinc-600  ${
            !isopen && " -translate-x-44 md:translate-x-0 md:w-12"
          }`}
        >
          <SideBar />
        </div>
        }
        <div className=" bg-base-300  overflow-auto flex-1">
            
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
