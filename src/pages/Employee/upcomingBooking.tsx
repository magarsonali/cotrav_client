import { Card } from '@mantine/core';
import IconAirplay from '../../components/Icon/IconAirplay';
import IconArchive from '../../components/Icon/IconArchive';
import IconArrowWaveLeftUp from '../../components/Icon/IconArrowWaveLeftUp';
import IconArrowLeft from '../../components/Icon/IconArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBusSimple, faCab, faHotel, faPlaneDeparture, faSubway } from '@fortawesome/free-solid-svg-icons';
// import { IconPlane, IconCar, IconBuildingSkyscraper, IconTicket, IconDownload } from "@tabler/icons-react";

interface UpcomingCardProps {
    type: 'flight' | 'taxi' | 'hotel' | 'bus' | 'train';
    title: string;
    subtitle: string;
    details: string;
    pnrLabel?: string;
    pnrOrInfo?: string;
    BookingId: string;
    buttons?: {
        href: string;
        label: string;
        onClick?: () => void;
    }[];
    onClick?: () => void;
}

export default function UpcomingCard({ type, title, subtitle, details, pnrOrInfo, buttons, pnrLabel, BookingId, onClick }: UpcomingCardProps) {
    const icon =
        type === 'hotel' ? (
            <FontAwesomeIcon icon={faHotel} className="theme-text w-4 h-4" />
        ) : type === 'flight' ? (
            <FontAwesomeIcon icon={faPlaneDeparture} className="theme-text w-4 h-4" />
        ) : type === 'bus' ? (
            <FontAwesomeIcon icon={faBusSimple} className="theme-text w-4 h-4" />
        ) : type === 'train' ? (
            <FontAwesomeIcon icon={faSubway} className="theme-text w-4 h-4" />
        ) : type === 'taxi' ? (
            <FontAwesomeIcon icon={faCab} className="theme-text w-4 h-4" />
        ) : (
            // type === "taxi" ? <IconArchive className="theme-text w-4 h-4" /> :
            <IconArrowWaveLeftUp className="theme-text w-4 h-4" />
        );

    return (
        <Card className={`card_background border shadow-sm w-[450px] h-[120px] shrink-0 flex flex-col justify-center cursor-pointer transition hover:shadow-md`}>
            <div className=" flex flex-col gap-2  px-3 py-2">
                {/* Header Row */}
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 font-medium">
                        {icon}
                        <span className="theme-text font-bold cursor-pointer hover:underline text-xs">{title}</span>
                        {pnrOrInfo && (
                            <span className="text-xs font-semibold ml-2">
                                {pnrLabel || 'PNR'}: {pnrOrInfo}
                            </span>
                        )}
                    </div>

                    <h5 onClick={onClick} className="theme-text font-semibold text-xs cursor-pointer ">
                        {BookingId}
                    </h5>
                </div>

                {/* Subtitle */}
                <div className="text-gray-800 font-semibold text-xs ">
                    {subtitle} | {details}
                </div>
                {/* {buttons && (
        <div className="flex gap-4 mt-2">
          {buttons.map((btn, i) => (
          <a
  key={i}
  href={btn.href}
  target="_blank"
  rel="noopener noreferrer"
  className=" text-green-600 hover:text-purple-500 text-xs"
>
  {btn.label}
</a>

          ))}
        </div>
      )} */}
                {buttons && (
  <div className="flex gap-2">
    {buttons.map((btn, i) => (
      <a
        key={i}
        href={btn.href}
        target="_blank"
        rel="noopener noreferrer"
        className="button_color text-white hover:bg-purple-200 text-xs px-3 py-1 rounded-sm flex items-center gap-1"
      >
        {btn.label}
      </a>
    ))}
  </div>
)}

                {/* Details */}
                {/* <div className="text-gray-800 font-semibold text-xs "> {details}</div> */}
            </div>
        </Card>
    );
}
