import {
  Archive,
  BadgePercent,
  ChartColumnBig,
  CircleChevronLeft,
  Ellipsis,
  LogOut,
  Package,
  Settings,
  Users,
  Volume2,
  WandSparkles,
} from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

const Sidebar = () => {
  return (
    <div className=" bg-accent p-3 w-[350px] flex flex-col gap-6 ">
      <div className=" flex gap-3 items-center ">
        <div className=" w-12 h-12 bg-primary rounded-xl "></div>
        <div className=" flex-1 flex justify-between items-center ">
          <div>
            <h3 className=" text-xl ">Zenstore</h3>
            <p className=" text-gray-400 text-sm ">Marketing Team</p>
          </div>
          <div className=" pr-2">
            <CircleChevronLeft size={24} className=" text-gray-500" />
          </div>
        </div>
      </div>
      <div className=" flex-1 space-y-3 ">
        <p className=" uppercase text-gray-400 text-sm ">Menu</p>
        <div className=" flex flex-col gap-2 ">
          <Button
            variant={"secondary"}
            className=" text-base w-full justify-start "
          >
            <Package size={24} className=" text-gray-400" />
            <p className=" text-gray-900 ">Overview</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <WandSparkles size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Ask AI</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <Archive size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Products</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <BadgePercent size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Sales Insights</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <Users size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Customer Feedback</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <Volume2 size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Marketing & Ads</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <Package size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Inventory</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <ChartColumnBig size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Reports</p>
          </Button>
        </div>
      </div>
      <div className=" space-y-3 ">
        <p className=" uppercase text-gray-400 text-sm ">Others</p>
        <div className=" flex flex-col gap-2 ">
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <Settings size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Settings</p>
          </Button>
          <Button
            variant={"ghost"}
            className=" text-base w-full justify-start "
          >
            <LogOut size={24} className=" text-gray-400" />
            <p className=" text-gray-600 ">Logout</p>
          </Button>
        </div>
      </div>
      <div className=" flex gap-3 items-center ">
        <div className=" w-12 h-12 bg-primary rounded-xl "></div>
        <div className=" flex-1 flex justify-between items-center ">
          <div>
            <h3 className=" text-xl ">Patrick Roberston</h3>
            <p className=" text-gray-400 text-sm ">patrick@gmail.com</p>
          </div>
          <div className=" pr-2">
            <Ellipsis size={24} className=" text-gray-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
