import React, { useState } from "react";
import { createPortal } from 'react-dom';
import { Model } from "../utility/Model";
import classNames from "classnames";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import { selectIsSidebarOpen,selectIsLoading } from "../../appstore/slices/uiSlice";
import { selectUserRole,selectAuthLoading } from "../../appstore/slices/authSlice";
import { Loader } from "../utility/Loader";
export const SideBar = () => {
  const isopen = useSelector(selectIsSidebarOpen);
  const userRole = useSelector(selectUserRole);
  const [model, setModel] = useState(false);
  const isAuthLoading=useSelector(selectAuthLoading);
  const isLoading=useSelector(selectIsLoading);

  const getNavLinkClasses = (isSidebarOpen) =>
    classNames("navlinks", {
      "md:rounded-full md:p-2 md:mx-1": !isSidebarOpen,
    });

  return (
    <>       {(isLoading || isAuthLoading ) && <Loader/>}

      <div className="flex flex-col h-full bg-base-100  ">
        <div className="flex flex-col pb-2">
          <button
            onClick={() => setModel(true)}
            className={classNames(
              "cursor-pointer active:scale-95 duration-400 mt-2 flex items-center rounded-r-full shadow-md rounded-l-full h-8 bg-white mx-1",
              { "mx-2": isopen }
            )}
          >
            <span className="material-symbols-outlined flex mx-auto shadow-[0px_0px_10px_1px_black] rounded-md bg-black text-white">
              add
            </span>
          </button>
          <ul
            className={classNames("flex-col flex gap-2 mt-4", {
              "mx-2": isopen,
            })}
          >
            {/* Admin Specific Links */}
            {userRole === "admin" && (
              <>
                <NavLink className={getNavLinkClasses(isopen)} to="manage-users">
                  <span className="text-black font-bold material-symbols-outlined">
                    people
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Users
                  </span>
                </NavLink>
                <NavLink
                  className={getNavLinkClasses(isopen)}
                  to="manage-courses"
                >
                  <span className="text-black font-bold material-symbols-outlined">
                    school
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Courses
                  </span>
                </NavLink>
              </>
            )}

            {/* Teacher Specific Links */}
            {userRole === "teacher" && (
              <>
                <NavLink
                  className={getNavLinkClasses(isopen)}
                  to="/courses"
                >
                  <span className="text-black font-bold material-symbols-outlined">
                    school
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Courses
                  </span>
                </NavLink>
                <NavLink
                  className={getNavLinkClasses(isopen)}
                  to="/feedbacks"
                >
                  <span className="text-black font-bold material-symbols-outlined">
                    person_add
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Feebacks
                  </span>
                </NavLink>
              </>
            )}

            {/* Student Specific Links */}
            {userRole === "student" && (
              <>
                <NavLink
                  className={getNavLinkClasses(isopen)}
                  to="/courses"
                >
                  <span className="text-black font-bold material-symbols-outlined">
                    book
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Courses
                  </span>
                </NavLink>
                <NavLink
                  className={getNavLinkClasses(isopen)}
                  to="/study"
                >
                  <span className="text-black font-bold material-symbols-outlined">
                    grade
                  </span>
                  <span className={classNames({ "md:hidden": !isopen })}>
                    Study
                  </span>
                </NavLink>
              </>
            )}
          </ul>
        </div>

        <ol className="bg-base-300 flex-auto">
          <li>a</li>
        </ol>
      </div>
      {model && createPortal(<Model close={setModel}>Hi </Model>,document.body)}

    </>
  );
};