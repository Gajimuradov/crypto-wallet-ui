import { useLayoutEffect, useMemo, useRef, useState, useEffect } from "react";
import { PriceChart } from "../../../../components/PriceChart";
import { Button } from "../../../../components/ui/button";
import { usePriceData } from "../../../../hooks/usePriceData";

const yAxisLabels = [
  { value: "15070.00" },
  { value: "15060.00" },
  { value: "15050.00" },
  { value: "15040.00" },
  { value: "15030.00" },
];

const xAxisLabels = [
  { time: "16:15" },
  { time: "16:30" },
  { time: "16:45" },
  { time: "17:00" },
  { time: "17:15" },
];

const activityFeed = [
  {
    name: "Dany",
    nameColor: "text-[#97fca6]",
    timestamp: "Today at 12:32",
    action: "Opened Long 10X",
    opacity: "opacity-20",
  },
  {
    name: "Gabriel",
    nameColor: "text-[#ff7f00]",
    timestamp: "Today at 12:45",
    action: "Opened Short 100X",
    opacity: "",
  },
];

const timeIntervals = [
  { label: "15S", active: false },
  { label: "1M", active: true },
  { label: "1H", active: false },
  { label: "1D", active: false },
];

const paginationDots = [
  { active: false, className: "w-2 h-2 bg-[#2e2e2e] rounded-[32px]" },
  { active: true, className: "w-6 h-2 bg-[#ecbc75] rounded-[32px]" },
  { active: false, className: "w-2 h-2 bg-[#2e2e2e] rounded-[32px]" },
  { active: false, className: "w-2 h-2 bg-[#2e2e2e] rounded-[32px]" },
  { active: false, className: "w-2 h-2 bg-[#2e2e2e] rounded-[32px]" },
];

const AXIS_COLUMN_WIDTH = 54;
const ACTIVITY_LEFT_OFFSET = 6;

export const PositionDetailsSection = () => {
  const { priceData, currentPrice, priceChange } = usePriceData();
  const [activeInterval, setActiveInterval] = useState("1M");
  const chartAreaRef = useRef<HTMLDivElement>(null);
  const [chartHeight, setChartHeight] = useState(0);
  const [dotHeight, setDotHeight] = useState(0);
  const dotRef = useRef<HTMLDivElement>(null);

  // Track chart area height changes
  useLayoutEffect(() => {
    const area = chartAreaRef.current;
    if (!area) return;

    const updateChartHeight = () => setChartHeight(area.getBoundingClientRect().height);
    updateChartHeight();

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target === area) {
          setChartHeight(entry.contentRect.height);
        }
      });
    });

    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  // Track reference dot position and height changes
  useEffect(() => {
    const dot = document.querySelector('.recharts-layer.recharts-reference-dot');
    if (!dot) return;

    const updatePosition = () => {
      const dotRect = dot.getBoundingClientRect();
      const chartRect = chartAreaRef.current?.getBoundingClientRect();
      
      if (!chartRect) return;

      // Calculate the relative position within the chart
      const relativeTop = dotRect.top - chartRect.top + dotRect.height / 2;
      setDotHeight(dotRect.height);
      setPriceLineTop(relativeTop);
    };

    // Initial position
    updatePosition();

    // Set up ResizeObserver for dynamic updates
    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          if (entry.target === dot) {
            updatePosition();
          }
        }
      });

      resizeObserver.observe(dot);
      return () => resizeObserver.disconnect();
    }
  }, [priceData]); // Re-run when price data changes

  const formatPrice = (price: number) => {
    const [whole, decimal] = price.toFixed(2).split(".");
    return { whole, decimal };
  };

  const { whole, decimal } = formatPrice(currentPrice);
  const isPositive = priceChange >= 0;

  const { chartMax, chartMin } = useMemo(() => {
    if (!priceData.length) {
      return {
        chartMax: currentPrice,
        chartMin: currentPrice,
      };
    }

    return {
      chartMax: Math.max(...priceData.map((p) => p.price)),
      chartMin: Math.min(...priceData.map((p) => p.price)),
    };
  }, [priceData, currentPrice]);

  const priceLineTop = useMemo(() => {
    if (!chartHeight) {
      return 0;
    }

    if (chartMax === chartMin) {
      return chartHeight / 2;
    }

    const range = chartMax - chartMin;
    const offset = ((chartMax - currentPrice) / range) * chartHeight;
    return Math.min(Math.max(offset, 0), chartHeight);
  }, [chartHeight, chartMax, chartMin, currentPrice]);

  return (
    <section className="flex flex-col items-center gap-3 pt-0 pb-3 px-0 w-full">
      <div className="flex-col items-start gap-2 px-3 py-0 w-full rounded-[18px] flex">
        <header className="flex items-end gap-2 w-full">
          <div className="flex flex-col items-start gap-1 flex-1">
            <div className="flex flex-col items-start gap-2 w-full">
              <div className="inline-flex items-center justify-end gap-2 mr-[-15.00px]">
                <div className="mt-[-1.00px] [font-family:'Geist',Helvetica] font-normal text-3xl tracking-[0] leading-[30px] whitespace-nowrap">
                  <span className="text-white leading-[36.0px]">{whole}</span>
                  <span className="text-[#ffffff80] leading-[36.0px]">.{decimal}</span>
                </div>
                <div className={`font-geist-text-18-regular font-[number:var(--geist-text-18-regular-font-weight)] text-[length:var(--geist-text-18-regular-font-size)] text-right tracking-[var(--geist-text-18-regular-letter-spacing)] leading-[var(--geist-text-18-regular-line-height)] whitespace-nowrap [font-style:var(--geist-text-18-regular-font-style)] ${
                  isPositive ? "text-[#97fca6e6]" : "text-[#ff573a]"
                }`}>
                  {isPositive ? "+" : ""}{priceChange.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          <div className="flex-col items-end px-0 py-1 flex-1 flex h-11 justify-between">
            <div className="gap-2 flex-1 inline-flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="gap-1 px-2.5 py-2 h-auto bg-[#222222] rounded-lg hover:bg-[#2a2a2a]"
              >
                <img src="/icon-favorite.svg" alt="Favorite" className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="gap-1 px-2.5 py-2 h-auto bg-[#222222] rounded-lg hover:bg-[#2a2a2a]"
              >
                <img src="/icon-settings.svg" alt="Settings" className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        <div className="chart-shell relative flex w-full flex-col pb-[60px]">
          <div className="flex h-full w-full gap-3">
            <div className="relative flex-1 pr-4">
              <div
                className="absolute left-0 right-0 bottom-[-63px] flex h-7 items-start justify-between border-t-[0.5px] border-[#ffffff1a] pl-1 pr-4"
              >
                {xAxisLabels.map((label, index) => (
                  <div
                    key={`x-axis-${index}`}
                    className="inline-flex flex-col items-center justify-end gap-1 pt-0 pb-0.5"
                  >
                    <img className="w-px flex-1" alt="Line" src="/line-1.svg" />
                    <div className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-[#ffffff80] text-[10px] text-center tracking-[0] leading-[15px] whitespace-nowrap">
                      {label.time}
                    </div>
                  </div>
                ))}
              </div>

              <div ref={chartAreaRef} className="h-full w-full">
                <PriceChart data={priceData} currentPrice={currentPrice} />
              </div>
            </div>

            <div
              className="relative flex min-h-[314px] flex-col items-center justify-between border-l-[0.5px] border-[#ffffff1a] pt-4 pb-2 pl-2"
              style={{ width: `${AXIS_COLUMN_WIDTH}px`, padding: 0, marginTop: "17px" }}
            >
              {yAxisLabels.map((label, index) => (
                <div
                  key={`y-axis-${index}`}
                  className="flex w-full items-center justify-center gap-1"
                >
                  <img
                    className="h-px flex-1"
                    alt="Line"
                    src="/line-196.svg"
                  />
                  <div className="inline-flex items-start justify-end">
                    <div className="text-[#ffffff80] mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[10px] tracking-[0] leading-[15px] whitespace-nowrap">
                      {label.value}
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="pointer-events-none absolute left-0 flex items-center"
                style={{ 
                  top: `calc(${priceLineTop}px - 1px)`,
                  height: `${dotHeight}px`,
                  transition: 'all 0.2s ease-in-out',
                  transform: 'translateY(-50%) translateX(-1%)'
                }}
              >
                <div className="rounded bg-[#97fca6] px-2 py-[1px]">
                  <div className="text-nighttextinverse [font-family:'Roboto',Helvetica] text-[10px] leading-[15px] whitespace-nowrap">
                    {currentPrice.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul
            className="absolute flex flex-col items-start px-0 pt-0 pb-7"
            style={{ left: `${ACTIVITY_LEFT_OFFSET}px`, bottom: "1px" }}
          >
            {activityFeed.map((activity, index) => (
              <li
                key={`activity-${index}`}
                className={`inline-flex items-center gap-2 px-2 py-1 ${activity.opacity}`}
              >
                <div className="flex w-[183px] flex-col items-start gap-0.5">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className={`mt-[-1.00px] font-geist-text-12-medium font-[number:var(--geist-text-12-medium-font-weight)] tracking-[var(--geist-text-12-medium-letter-spacing)] [font-style:var(--geist-text-12-medium-font-style)] text-[length:var(--geist-text-12-medium-font-size)] leading-[var(--geist-text-12-medium-line-height)] ${activity.nameColor}`}
                    >
                      {activity.name}
                    </span>
                    <span className="font-geist-text-10-regular font-[number:var(--geist-text-10-regular-font-weight)] text-[#73767d] text-[length:var(--geist-text-10-regular-font-size)] tracking-[var(--geist-text-10-regular-letter-spacing)] leading-[var(--geist-text-10-regular-line-height)] whitespace-nowrap [font-style:var(--geist-text-10-regular-font-style)]">
                      {activity.timestamp}
                    </span>
                  </div>
                  <span className="font-geist-text-12-medium font-[number:var(--geist-text-12-medium-font-weight)] text-white text-[length:var(--geist-text-12-medium-font-size)] tracking-[var(--geist-text-12-medium-letter-spacing)] leading-[var(--geist-text-12-medium-line-height)] [font-style:var(--geist-text-12-medium-font-style)]">
                    {activity.action}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex h-9 items-start gap-2 p-1 w-full rounded-xl">
          {timeIntervals.map((interval, index) => (
            <Button
              key={`interval-${index}`}
              variant="ghost"
              onClick={() => setActiveInterval(interval.label)}
              className={`flex items-center justify-center gap-1 px-4 py-2 flex-1 h-auto rounded-lg ${
                activeInterval === interval.label
                  ? "border-[none] bg-[linear-gradient(0deg,rgba(244,164,44,0.05)_0%,rgba(244,164,44,0.05)_100%),linear-gradient(0deg,rgba(30,30,30,1)_0%,rgba(30,30,30,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-lg before:[background:linear-gradient(45deg,rgba(236,189,117,0.3)_0%,rgba(236,102,51,0.3)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
                  : "bg-[#222222] hover:bg-[#2a2a2a]"
              }`}
            >
              <span
                className={`mt-[-3.50px] mb-[-1.50px] font-geist-text-12-regular font-[number:var(--geist-text-12-regular-font-weight)] text-[length:var(--geist-text-12-regular-font-size)] tracking-[var(--geist-text-12-regular-letter-spacing)] leading-[var(--geist-text-12-regular-line-height)] whitespace-nowrap [font-style:var(--geist-text-12-regular-font-style)] ${
                  activeInterval === interval.label ? "text-[#f3a32b]" : "text-white"
                }`}
              >
                {interval.label}
              </span>
            </Button>
          ))}
        </div>
      </div>

      <nav
        className="inline-flex items-center justify-center gap-2"
        aria-label="Pagination"
      >
        {paginationDots.map((dot, index) => (
          <div key={`dot-${index}`} className={dot.className} />
        ))}
      </nav>
    </section>
  );
};
