import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { useWallet } from "../../../../hooks/useWallet";

interface ChartSectionProps {
  onWalletConnect?: (isConnected: boolean) => void;
}

export const ChartSection = ({ onWalletConnect }: ChartSectionProps): JSX.Element => {
  const { isConnected, address, connectWallet, disconnectWallet, getTruncatedAddress } = useWallet();

  const handleWalletClick = () => {
    if (isConnected) {
      disconnectWallet();
      onWalletConnect?.(false);
    } else {
      connectWallet();
      onWalletConnect?.(true);
    }
  };

  return (
    <section className="flex flex-col items-start gap-2.5 p-3 w-full">
      <div className="flex items-center justify-between gap-3 w-full bg-[#1b1b1b] p-3">
        <Button
          variant="ghost"
          className="inline-flex items-center gap-2 px-2 py-1.5 bg-[#222222] rounded-xl hover:bg-[#2a2a2a] h-auto"
        >
          <img
            className="w-6 h-6"
            alt="Icons token btc"
            src="/icons-token-btc.svg"
          />

          <div className="inline-flex items-center gap-1">
            <span className="font-geist-text-12-medium font-[number:var(--geist-text-12-medium-font-weight)] text-white text-[length:var(--geist-text-12-medium-font-size)] tracking-[var(--geist-text-12-medium-letter-spacing)] leading-[var(--geist-text-12-medium-line-height)] whitespace-nowrap [font-style:var(--geist-text-12-medium-font-style)]">
              BTCDEGEN/USDC
            </span>

            <span className="font-geist-text-10-regular font-[number:var(--geist-text-10-regular-font-weight)] text-[#ffffff80] text-[length:var(--geist-text-10-regular-font-size)] tracking-[var(--geist-text-10-regular-letter-spacing)] leading-[var(--geist-text-10-regular-line-height)] whitespace-nowrap [font-style:var(--geist-text-10-regular-font-style)]">
              100x
            </span>
          </div>

          <ChevronDownIcon className="w-4 h-4 text-white" />
        </Button>

        <Button
          variant="ghost"
          onClick={handleWalletClick}
          className={`inline-flex h-9 items-center gap-2 px-3 py-0 rounded-xl ${
            isConnected
              ? "bg-[#222222] hover:bg-[#2a2a2a]"
              : "bg-[linear-gradient(161deg,rgba(151,252,166,0.1)_0%,rgba(246,201,15,0.1)_100%)] hover:bg-[linear-gradient(161deg,rgba(151,252,166,0.15)_0%,rgba(246,201,15,0.15)_100%)]"
          }`}
        >
          <span
            className={`font-geist-text-12-medium font-[number:var(--geist-text-12-medium-font-weight)] text-[length:var(--geist-text-12-medium-font-size)] tracking-[var(--geist-text-12-medium-letter-spacing)] leading-[var(--geist-text-12-medium-line-height)] whitespace-nowrap [font-style:var(--geist-text-12-medium-font-style)] ${
              isConnected
                ? "text-white"
                : "bg-[linear-gradient(161deg,rgba(151,252,166,1)_0%,rgba(246,201,15,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent"
            }`}
          >
            {isConnected && address ? getTruncatedAddress(address) : "Connect Wallet"}
          </span>
        </Button>
      </div>
    </section>
  );
};
