import { Icons } from "../ui/icons";

export const PromoBanner = () => {
  return (
    <div
      className="flex w-full items-center justify-center gap-2 bg-[#F8E1D9] border-rounded px-4 py-3 text-center text-sm font-medium"
    >
      <Icons.gift className="h-5 w-5" />
      <span>
          BLACK FRIDAY DEAL - <span className="font-bold">70% OFF</span>
      </span>
    </div>
  );
};

export default PromoBanner;