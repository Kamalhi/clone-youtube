import React from "react";

import Image from "next/image";
import {
  topSidebarMenu,
  subscriptionsMenu,
  forYou,
  exploreMenu,
  moreYoutube,
  iconHelp,
  IconMaterial,
  miniSideBar,
  sideBarSection,
} from "@/lib/sidebar-data";

type SidebarExampleProps = {
  collapsed: boolean;
};

const SidebarExample = ({ collapsed }: SidebarExampleProps) => {
  if (collapsed) {
    return (
      <nav className="fixed top-14 bottom-0 left-0 w-[72px] flex flex-col gap-0 items-center">
        {miniSideBar.items.map((item) => (
          <div
            key={item.name}
            className="w-full flex justify-center hover:cursor-pointer pt-2"
          >
            <div className="flex flex-col gap-0 items-center justify-center w-[64px] h-[64px] hover:bg-[#cccccc]/50 rounded-lg">
              <item.icon sx={{ fontSize: 32 }} />
              <p className="flex items-center md:text-[10px]">{item.name}</p>
            </div>
          </div>
        ))}
      </nav>
    );
  } else {
    return (
      <nav className="sidebar fixed flex items-center flex-col top-14 bottom-0 left-0 pb-4 md:w-[240px]">
        {sideBarSection.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="flex flex-col pt-4 pb-4 w-full border-b border-[#555555]"
          >
            <div className="flex flex-col gap-2">
              {/* label */}
              {"label" in section && typeof section.label === "string" && (
                <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-[#cccccc]/80 py-1 px-5 rounded-lg">
                  <p className="md:text-[16px]">{section.label}</p>
                  {section.showArrow && (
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
                        d="m8.25 4.5 7.5 7.5-7.5 7.5"
                      />
                    </svg>
                  )}
                </div>
              )}

              {/* items */}
              {section.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 hover:cursor-pointer hover:bg-[#cccccc]/80 py-1 px-5 rounded-lg"
                >
                  {"icon" in item && <item.icon sx={{ fontSize: 32 }} />}
                  {"image" in item && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-6 h-6 rounded-full"
                    />
                  )}
                  <p className="flex items-center md:text-[14px] whitespace-nowrap">
                    {item.name}
                  </p>
                </div>
              ))}

              {/* show more */}
              {"labelMore" in section &&
                typeof section.labelMore === "string" && (
                  <button className="flex items-center gap-2 hover:cursor-pointer hover:bg-[#cccccc]/80 py-1 px-5 rounded-lg">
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
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                    <p className="md:text-[16px]">{section.labelMore}</p>
                  </button>
                )}
            </div>
          </div>
        ))}
        <div className="pt-4">
          <div className="flex items-center justify-center w-[200px] px-5">
            <p className="md:text-[12px]">
              Hello, Its just website clone. You can do it this page for your
              exercise building your website. Hope its useful.
            </p>
          </div>
        </div>
      </nav>
    );
  }
};

export default SidebarExample;
