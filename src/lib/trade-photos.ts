import terminal from "@/assets/trade/terminal-1280.webp";
import terminalSmall from "@/assets/trade/terminal-640.webp";
import warehouse from "@/assets/trade/warehouse-1440.webp";
import warehouseSmall from "@/assets/trade/warehouse-640.webp";
import inspection from "@/assets/trade/inspection-1440.webp";
import inspectionSmall from "@/assets/trade/inspection-640.webp";
import meeting from "@/assets/trade/meeting-1440.webp";
import meetingSmall from "@/assets/trade/meeting-640.webp";
import handshake from "@/assets/trade/handshake-1440.webp";
import handshakeSmall from "@/assets/trade/handshake-640.webp";
import tradeOffice from "@/assets/trade/trade-office-1536.webp";
import tradeOfficeSmall from "@/assets/trade/trade-office-640.webp";
import ship from "@/assets/trade/ship-1440.webp";
import shipSmall from "@/assets/trade/ship-640.webp";

export type TradePhoto = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

function photo(src: string, small: string, width: number, height: number, alt: string): TradePhoto {
  return { src, srcSet: `${small} 640w, ${src} ${width}w`, width, height, alt };
}

export const tradePhotos = {
  terminal: photo(
    terminal,
    terminalSmall,
    1280,
    720,
    "Aerial view of the Port of Cork container terminal",
  ),
  warehouse: photo(
    warehouse,
    warehouseSmall,
    1440,
    960,
    "A warehouse aisle lined with stocked pallet racks",
  ),
  inspection: photo(
    inspection,
    inspectionSmall,
    1440,
    960,
    "An inspector observes a bottling line",
  ),
  meeting: photo(
    meeting,
    meetingSmall,
    1440,
    960,
    "A business professional takes notes at a meeting",
  ),
  handshake: photo(
    handshake,
    handshakeSmall,
    1440,
    960,
    "Two people shake hands across a meeting table",
  ),
  office: photo(
    tradeOffice,
    tradeOfficeSmall,
    1536,
    768,
    "Illustration of a trade office overlooking a container port",
  ),
  ship: photo(ship, shipSmall, 1440, 960, "A container ship crossing open water"),
};
