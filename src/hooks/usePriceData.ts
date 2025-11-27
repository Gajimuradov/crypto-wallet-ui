import { useEffect, useState } from "react";

export interface PricePoint {
  time: string;
  price: number;
  timestamp: number;
}

const PRICE_INTERVAL_MS = 15000;
const INITIAL_POINTS = 180;
const MIN_PRICE = 15030;
const MAX_PRICE = 15070;
const BASE_PRICE = 15050;
const randomNormal = (mean = 0, stdDev = 1) => {
  const u = 1 - Math.random();
  const v = 1 - Math.random();
  const magnitude = Math.sqrt(-2.0 * Math.log(u));
  const angle = 2.0 * Math.PI * v;
  return mean + stdDev * magnitude * Math.cos(angle);
};

const clampPrice = (price: number) => Math.min(MAX_PRICE, Math.max(MIN_PRICE, price));

const createPricePoint = (timestamp: number, previousPrice: number) => {
  const macroWave = Math.sin(timestamp / (1000 * 60 * 9)) * 8; // slow swings
  const microWave = Math.cos(timestamp / (1000 * 60 * 2)) * 3; // faster ripples
  const targetPrice = BASE_PRICE + macroWave + microWave;
  const meanReversion = (targetPrice - previousPrice) * 0.18;
  const noise = randomNormal(0, 0.45);
  const next = Number((previousPrice + meanReversion + noise).toFixed(2));
  return clampPrice(next);
};

export const usePriceData = () => {
  const [priceData, setPriceData] = useState<PricePoint[]>([]);
  const [currentPrice, setCurrentPrice] = useState(BASE_PRICE);
  const [priceChange, setPriceChange] = useState(2.3);

  useEffect(() => {
    const generateInitialData = () => {
      const data: PricePoint[] = [];
      const now = Date.now();
      let price = BASE_PRICE;

      for (let i = INITIAL_POINTS; i >= 0; i--) {
        const timestamp = now - i * PRICE_INTERVAL_MS;
        const time = new Date(timestamp).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });

        price = createPricePoint(timestamp, price);
        data.push({ time, price, timestamp });
      }

      return data;
    };

    setPriceData(generateInitialData());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPriceData((prevData) => {
        const lastPoint = prevData[prevData.length - 1];
        const lastPrice = lastPoint?.price || BASE_PRICE;
        const nextTimestamp = (lastPoint?.timestamp || Date.now()) + PRICE_INTERVAL_MS;
        const nextPrice = createPricePoint(nextTimestamp, lastPrice);

        const time = new Date(nextTimestamp).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });

        const newPoint: PricePoint = {
          time,
          price: nextPrice,
          timestamp: nextTimestamp,
        };

        const updatedData = [...prevData.slice(-INITIAL_POINTS), newPoint];

        const firstPrice = updatedData[0].price;
        const changePercent = ((nextPrice - firstPrice) / firstPrice) * 100;

        setCurrentPrice(nextPrice);
        setPriceChange(changePercent);

        return updatedData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return {
    priceData,
    currentPrice,
    priceChange,
  };
};
