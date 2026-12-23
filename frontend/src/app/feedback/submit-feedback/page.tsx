import { FC } from "react";
import React from 'react';
import FeedbackScreen from "~/components/dashboard/feedback";
import Link from "next/link";
import { Icons } from "~/components/ui/icons";

const FeedbackPage: FC = () => {
  return (
    <main className="flex h-full flex-col">
    <div className="size-full">
      <FeedbackScreen />
    </div>
    </main>
  );
};

export default FeedbackPage;
