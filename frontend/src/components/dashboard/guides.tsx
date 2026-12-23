"use client";

import { FC } from "react";
import { useDashboard } from "~/hooks/dashboard/useDashboard";
import ReactMarkdown from "react-markdown";
import { Icons } from "~/components/ui/icons";
import Link from "next/link";



type GuideColorMap = {
  [key: string]: string; // Define the shape of our object
};

const guideColors: GuideColorMap = {
  goals: "#FCBC08", // Gold
  hydration: "#00BFFF", // DeepSkyBlue
  macrotargets: "#32CD32", // LimeGreen
  micronutrition: "#FF4500", // OrangeRed
};

type GuidesProps = {
  guide: GuideType;
};


const Guides: FC<GuidesProps> = ({ guide }) => {
  const { data, error, isLoading } = useDashboard({
    disabled: false,
  });

  const guideColor = guideColors[guide] || '#85D3FF';

  function getGuideContent(guide: GuideType, data: userDashboard): string {
    const guideMap = {
      goals: data.userGoalsGuide,
      hydration: data.WaterIntake,
      macrotargets: data.MacroTargets,
      micronutrition: data.MicroGuide,
      guthealth: data.GutHealthGuide,
    };
    return guideMap[guide];
  }

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="px-6 py-2 pb-32">
      <div className="mb-6 flex items-center justify-between font-bold">
        <Link href="/dashboard">
          <Icons.arrowLeft />
        </Link>

        <span className="capitalize text-[#222B45]">{guide}</span>

        <span className="text-xs"></span>
      </div>
      <div
      style={{
        backgroundColor: `${guideColor}1A`, // Dynamic background color with opacity
        borderColor: `${guideColor}33`, // Dynamic border color with opacity
        borderWidth: '2px',
        borderStyle: 'solid',
        borderRadius: '1rem',
        padding: '2.5rem 1.5rem',
      }}
    >
      <ReactMarkdown className="prose prose-sm prose-blue w-full min-w-full rounded-2xl">
        {getGuideContent(guide, data!)}
      </ReactMarkdown>
    </div>
    </div>
  );
};

export default Guides;
