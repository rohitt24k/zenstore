import { Bell, Calendar, Command, Search } from "lucide-react";
import React from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const Header = () => {
  return (
    <header className=" flex justify-between items-center ">
      <div>
        <label className=" flex items-center gap-2 bg-accent rounded-md h-12 px-3 ">
          <Search size={20} className=" text-gray-400 " />
          <input
            type="text"
            className=" outline-none border-none "
            placeholder="Search anything"
          />
          <Badge variant={"secondary"} className=" text-gray-400 ">
            <Command /> <span>F</span>
          </Badge>
        </label>
      </div>
      <div className=" flex gap-3 ">
        <Button
          variant={"secondary-dark"}
          size={"icon"}
          className=" text-gray-500 "
        >
          <Bell size={20} />
        </Button>
        <Button variant={"secondary-dark"} className=" text-gray-500 ">
          <Calendar size={20} />
          <p>June 2025</p>
        </Button>
      </div>
    </header>
  );
};

export default Header;
