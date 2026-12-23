import React from "react";
import { Icons } from "./ui/icons";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between p-6">
      <Icons.logo />
      <button>
        <Icons.menu />
      </button>
    </div>
  );
};

export default Navbar;
