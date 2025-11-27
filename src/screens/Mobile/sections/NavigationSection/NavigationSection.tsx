import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    id: "trade",
    label: "Trade",
    icon: "/union.svg",
    active: true,
  },
  {
    id: "positions",
    label: "Positions",
    icon: "/icons-navigation.svg",
    active: false,
  },
  {
    id: "rewards",
    label: "Rewards",
    icon: "/egg-icon.svg",
    active: false,
    badge: "345,29k",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "/icons-navigation-1.svg",
    active: false,
  },
];

export const NavigationSection = (): JSX.Element => {
  return (
    <nav className="flex flex-col w-full items-start bg-[#1e1e1e] rounded-[20px_20px_0px_0px] border-t [border-top-style:solid] border-[#ffffff0d]">
      <div className="flex flex-col items-start w-full">
        <div className="flex items-center p-2 w-full h-11 justify-between">
          <div className="inline-flex items-center justify-center">
            <div className="inline-flex gap-2 px-[5px] py-0 items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-normal text-[#ffffff80] text-xs tracking-[0] leading-[13.2px] whitespace-nowrap">
                Position details
              </span>
            </div>
          </div>

          <div className="inline-flex items-start gap-2">
            <Button
              variant="ghost"
              className="inline-flex items-center gap-1 px-4 py-2 h-auto rounded-lg bg-[linear-gradient(0deg,rgba(38,38,38,1)_0%,rgba(38,38,38,1)_100%)] hover:opacity-90 transition-opacity"
            >
              <span className="font-geist-text-12-regular font-[number:var(--geist-text-12-regular-font-weight)] text-white text-[length:var(--geist-text-12-regular-font-size)] tracking-[var(--geist-text-12-regular-letter-spacing)] leading-[var(--geist-text-12-regular-line-height)] [font-style:var(--geist-text-12-regular-font-style)]">
                Margin $10
              </span>
            </Button>

            <Button
              variant="ghost"
              className="items-center gap-1 px-4 py-2 h-auto bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors"
            >
              <span className="font-geist-text-12-regular font-[number:var(--geist-text-12-regular-font-weight)] text-white text-[length:var(--geist-text-12-regular-font-size)] tracking-[var(--geist-text-12-regular-letter-spacing)] leading-[var(--geist-text-12-regular-line-height)] [font-style:var(--geist-text-12-regular-font-style)]">
                Leverage 10x
              </span>
            </Button>

            <Button variant="ghost" size="icon" className="w-7 h-auto p-0 hover:bg-white/5 rounded-lg">
              <img className="w-7" alt="Vui select" src="/right.svg" />
            </Button>
          </div>
        </div>

        <div className="flex items-start justify-center gap-2 px-3 py-2 w-full">
          <Button
            variant="ghost"
            className="flex-1 bg-[#97fca61a] rounded-[10px] h-9 hover:bg-[#97fca61a] p-4"
          >
            <span className="text-[#97fca6] font-geist-text-14-medium font-[number:var(--geist-text-14-medium-font-weight)] text-[length:var(--geist-text-14-medium-font-size)] tracking-[var(--geist-text-14-medium-letter-spacing)] leading-[var(--geist-text-14-medium-line-height)] [font-style:var(--geist-text-14-medium-font-style)]">
              Long
            </span>
          </Button>

          <Button
            variant="ghost"
            className="flex-1 bg-[#ff583a1a] rounded-[10px] h-9 hover:bg-[#ff583a1a] p-4"
          >
            <span className="text-[#ff573a] font-geist-text-14-medium font-[number:var(--geist-text-14-medium-font-weight)] text-[length:var(--geist-text-14-medium-font-size)] tracking-[var(--geist-text-14-medium-letter-spacing)] leading-[var(--geist-text-14-medium-line-height)] [font-style:var(--geist-text-14-medium-font-style)]">
              Short
            </span>
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2 w-full">
        <div className="flex items-start justify-between w-full h-[50px]">
          {navigationItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className="flex flex-col items-center justify-center gap-0.5 flex-1 rounded-xl h-auto p-0 hover:bg-white/5 transition-colors relative"
            >
              <div
                className={`flex w-9 h-9 items-center justify-center gap-2.5 rounded-xl ${
                  item.active
                    ? "bg-[linear-gradient(163deg,rgba(151,252,166,0.1)_2%,rgba(255,197,2,0.1)_100%)]"
                    : ""
                }`}
              >
                {item.id === "trade" ? (
                  <div className="relative w-5 h-5">
                    <img
                      className="absolute top-px left-px w-[18px] h-[19px]"
                      alt="Union"
                      src={item.icon}
                    />
                  </div>
                ) : item.id === "rewards" ? (
                  <div className="relative w-[15px] h-5 bg-[url(/egg-icon.svg)] bg-[100%_100%]" />
                ) : (
                  <img className="w-5 h-5" alt={item.label} src={item.icon} />
                )}
              </div>

              <span
                className={`font-geist-text-10-medium font-[number:var(--geist-text-10-medium-font-weight)] text-[length:var(--geist-text-10-medium-font-size)] text-center tracking-[var(--geist-text-10-medium-letter-spacing)] leading-[var(--geist-text-10-medium-line-height)] [font-style:var(--geist-text-10-medium-font-style)] ${
                  item.active ? "text-white" : "text-[#ffffff80]"
                }`}
              >
                {item.label}
              </span>

              {item.badge && (
                <Badge className="absolute -top-3 right-0 bg-[#ecbd7533] hover:bg-[#ecbd7533] rounded-xl px-1.5 py-0.5 h-auto">
                  <span className="font-geist-text-10-medium font-[number:var(--geist-text-10-medium-font-weight)] text-[#ecbd75] text-[length:var(--geist-text-10-medium-font-size)] tracking-[var(--geist-text-10-medium-letter-spacing)] leading-[var(--geist-text-10-medium-line-height)] [font-style:var(--geist-text-10-medium-font-style)]">
                    {item.badge}
                  </span>
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};
