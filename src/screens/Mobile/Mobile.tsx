import { ChevronRightIcon, MoreHorizontalIcon, XIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { ChartSection } from "./sections/ChartSection";
import { NavigationSection } from "./sections/NavigationSection";
import { PositionDetailsSection } from "./sections/PositionDetailsSection";

export const Mobile = () => {
  return (
    <div className="adaptive-surface relative min-h-screen w-full overflow-hidden">
      <div className="app-safe-area relative z-10 flex min-h-screen w-full items-center justify-center">
        <div className="app-shell mx-auto flex w-full flex-col items-stretch rounded-[32px] bg-[#1b1b1b] shadow-[0px_40px_120px_rgba(0,0,0,0.35)] transition-all duration-300">
        <header className="rounded-t-[32px] bg-[#222222] px-3 py-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-3">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl p-0">
                <MoreHorizontalIcon className="h-5 w-5 text-white" />
              </Button>
              <ChevronRightIcon className="h-3 w-3 text-white" />
            </div>
            <p className="font-geist-text-14-medium text-white">Mini App</p>
            <div className="flex flex-1 justify-end">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl p-0">
                <XIcon className="h-5 w-5 text-white" />
              </Button>
            </div>
          </div>
        </header>

        <ChartSection />
        <PositionDetailsSection />
        <NavigationSection />

        </div>
      </div>
    </div>
  );
};
