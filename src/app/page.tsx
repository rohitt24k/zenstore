"use client";

import { Button } from "@/components/ui/button";
import CardSection1 from "@/components/dashboard/ChartSection1";
import CardSection2 from "@/components/dashboard/ChartSection2";
import ChartSection3 from "@/components/dashboard/ChartSection3";
import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/dashboard/Sidebar";
import { ArrowUpFromLine, RefreshCw } from "lucide-react";

export default function Home() {
  return (
    <div className=" flex min-h-screen ">
      {/* sidebar */}
      <div className=" sticky left-0 top-0 p-2 h-screen flex rounded-xl overflow-hidden ">
        <Sidebar />
      </div>
      <section className=" p-4 flex-1 ">
        <Header />
        <main className=" mt-6 space-y-6 ">
          {/* the overview part (text and all..) */}
          <div className=" flex justify-between items-center ">
            <div className=" flex flex-col gap-1 ">
              <h3 className=" text-2xl text-gray-700 ">Overview</h3>
              <p className=" text-gray-400 text-sm ">
                Here&apos;s how your store is performing today.
              </p>
            </div>
            <div className=" flex gap-2 ">
              <Button>
                <ArrowUpFromLine size={16} />
                <span>Export Data</span>
              </Button>
              <Button
                variant={"secondary-dark"}
                size={"icon"}
                className=" text-gray-500 "
              >
                <RefreshCw />
              </Button>
            </div>
          </div>
          {/* all the charts */}
          <CardSection1 />

          <CardSection2 />

          <ChartSection3 />
        </main>
      </section>
    </div>
  );
}
