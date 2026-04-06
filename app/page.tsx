"use client";

import { useState } from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import HomePage from "./components/homepage";

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="">
      <Navbar toggleSidebar={() => setCollapsed((prev) => !prev)} />
      <Sidebar collapsed={collapsed} />
      {/* <Sidebar collapsed={collapsed} /> */}
      <HomePage collapsed={collapsed} />
    </div>
  );
}
