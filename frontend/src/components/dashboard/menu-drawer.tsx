"use client";

import React from 'react';
import axios from 'axios';
import { Button } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import SignOutButton from "~/components/auth/sign-out-button";
import { Drawer, DrawerContent, DrawerTrigger } from "~/components/ui/drawer";
import { getVersion } from "~/services/dashboard/dashboard.service";
import { useVersion } from "~/hooks/dashboard/useVersion";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FC } from "react";


const MenuDrawer = () => {
  const [disabled, setDisabled] = useState(false);
  const [username, setUsername] = useState("");

  const { data: version } = useVersion({ disabled });

  useEffect(() => {
    if (version && version?.UserName !== username) {
      setDisabled(true);
      setUsername(version?.UserName);
    }
  }, [version, version?.UserName]);

  const aUserName = username ??  "";

  const router = useRouter(); // Instantiate the useRouter hook

  const handleRateClick = () => {
    router.push('/feedback/submit-feedback');
  };


  return (
    <Drawer direction="top">
      <DrawerTrigger className="rounded-full p-2 text-black transition-all duration-200 hover:bg-[#F6DDD0]/90">
        <Icons.menu className="size-6" />
      </DrawerTrigger>
      <DrawerContent className="mx-auto flex max-w-3xl flex-col gap-3 p-5">
        <p className="px-2 font-bold text-[#1D283B]">{aUserName}</p>
        <Button
          onClick={handleRateClick} // Added onClick event handler
          className="flex flex-row justify-between rounded-2xl border-b-4 border-black py-3 font-bold"
        >
          <span>Give us your feedback</span>
          <Icons.star />
        </Button>
        <SignOutButton>
          <span>Log out</span>
        </SignOutButton>
      </DrawerContent>
    </Drawer>
  );
};

export default MenuDrawer;
