import { useEffect, useState } from "react";
import { HomeIcon } from "@heroicons/react/24/solid";
import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline";
import { UserGroupIcon } from "@heroicons/react/24/solid";
import { ArrowLeftEndOnRectangleIcon } from "@heroicons/react/24/outline";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import logo from "../assets/image/logo.jpg";
const Header = () => {
  const [isUser, setIsUser] = useState(false);
  const [isOpentSetting, setIsOpentSetting] = useState(false);
  const handelGoLogin = () => {};

  useEffect(() => {
    const handelcloseSetting = () => setIsOpentSetting(false);
    document.addEventListener("click", handelcloseSetting);

    return () => document.removeEventListener("click", handelcloseSetting);
  }, []);
  return (
    <div className="bg-gradient-to-r from-amber-100 flex to-green-100 min-h-20 fixed top-0 left-0 right-0">
      <div className="flex justify-between container mx-auto px-4 my-auto">
        <div className=" flex items-center">
          <ClipboardDocumentListIcon className="w-10 h-10 text-gray-600 " />
        </div>
        <div className="flex space-x-4 text-2xl text-gray-700">
          <div className="p-1 my-1 rounded-xl cursor-pointer flex items-center">
            <p className=" mr-2 font-bold">Home</p>
            <HomeIcon className="w-8 h-8 " />
          </div>

          <div className="p-1 my-1 rounded-xl cursor-pointer flex items-center">
            <p className=" mr-2 font-bold">ListUser</p>
            <UserGroupIcon className="w-8 h-8 " />
          </div>
        </div>

        <div className="flex space-x-5 text-xl">
          {isUser ? (
            <>
              <div
                className=" flex items-center space-x-3
              "
              >
                <p className="text-base">Đặng Ngọc Khôi</p>
                <div className="relative">
                  <img
                    src={logo}
                    alt=""
                    className="w-7 h-7 rounded-full cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsOpentSetting(!isOpentSetting);
                    }}
                  />
                  {isOpentSetting ? (
                    <>
                      <div className="absolute top-10 right-4 animate-[fadeIn_0.3s_ease-out]">
                        <div className="bg-gradient-to-b rounded-lg from-green-300 via-blue-200 to-pink-500 flex flex-col ">
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className=" text-xl px-1 pt-1 pb-[2px] flex"
                          >
                            <div className="border-b-2 cursor-pointer rounded-xl border-indigo-500 bg-white px-5 py-1 flex items-center text-gray-500 hover:text-gray-900">
                              <p className="mr-1">Logout</p>
                              <ArrowLeftEndOnRectangleIcon className="h-6 w-6" />
                            </div>
                          </div>
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className=" text-xl px-1 pt-[2px] pb-1 flex"
                          >
                            <div className="border-b-2 cursor-pointer rounded-xl border-indigo-500 bg-white px-5 py-1 flex items-center text-gray-500 hover:text-gray-900">
                              <p className="mr-1">Setting</p>
                              <Cog6ToothIcon className="h-6 w-6" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <></>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to={"/login"}>
                <div className="group  my-1 p-1 rounded-2xl cursor-pointer bg-gradient-to-r from-blue-400 to-purple-300  text-gray-600 hover:scale-105 transition-all duration-200 ease-out">
                  <p className=" bg-white py-1 px-5 cursor-pointer rounded-xl bg-gradient-to-r from-green-200 to-green-100  group-hover:text-gray-900">
                    Login
                  </p>
                </div>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
