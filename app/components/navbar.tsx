import { fontRoboto } from "@/lib/font";
import Image from "next/image";

type NavbarProps = {
  toggleSidebar: () => void;
};

const Navbar = ({ toggleSidebar }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-white flex items-center justify-between px-4 shadow-md z-50">
      {/* Navbar Left */}
      <div className="flex gap-5 items-center justify-center w-fit">
        <button className="hover:cursor-pointer p-2 rounded-full hover:bg-[#cccccc]/80 transition duration-300 ease-in">
          {/* svg hamburger */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
            onClick={toggleSidebar}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
        <div className="flex gap-1 items-end hover:cursor-pointer">
          <Image
            src="/images/youtube.png"
            alt="youtube_logo"
            width={30}
            height={10}
            className="w-full h-auto"
          ></Image>
          <p className={`md:text-[20px] font-semibold ${fontRoboto.className}`}>
            YouTube
          </p>
        </div>
      </div>
      {/* Navbar Middle */}
      <div className="flex items-center justify-center gap-3">
        <div className="flex items-center justify-center gap-0 w-[500px]">
          <input
            type="text"
            placeholder="Search"
            className="text-left w-[92%] h-[40px] border border-solid rounded-l-[20px] px-4 placeholder:md:text-[14px] md:text-[14px] border-gray-300 outline-none focus:border-blue-800 focus:inset-shadow-sm focus:shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]"
          />
          {/* svg search */}
          <div className="border border-solid w-[8%] h-[40px] flex items-center justify-center rounded-r-[20px] bg-[#cccccc]/20 hover:bg-[#cccccc]/40 hover:cursor-pointer border-gray-300 outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </div>
        </div>
        {/* svg microphone */}
        <button className="bg-[#cccccc]/30 p-2 rounded-full hover:bg-[#cccccc]/60 hover:cursor-pointer transition duration-200 ease-in">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
            />
          </svg>
        </button>
      </div>
      {/* Navbar Right */}
      <div className="flex items-center justify-center gap-3">
        <button className="px-3 py-2 bg-[#cccccc]/40 rounded-full w-auto flex gap-2 items-center justify-center hover:cursor-pointer hover:bg-[#cccccc]/60 transition duration-200 ease-in">
          {/* svg add */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          <p className="md:text-[14px]">Create</p>
        </button>
        {/* svg notification */}
        <button className="p-2 rounded-full hover:bg-[#cccccc]/60 hover:cursor-pointer transition duration-200 ease-in">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
        </button>
        <button className="p-2 hover:cursor-pointer hover:bg-[#cccccc]/60 transition duration-200 ease-in rounded-full">
          {/* svg user */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
