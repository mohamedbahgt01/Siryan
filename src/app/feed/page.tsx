import React from "react";
import { Navbar } from "@/layout/Navbar";
import { Sidebar } from "@/layout/Sidebar";

const page = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f6faf9] font-sans text-[#181c1c]">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <h1>Feed</h1>
          </div>
        </main>
      </div>
    </div>
  );
};

export default page;
