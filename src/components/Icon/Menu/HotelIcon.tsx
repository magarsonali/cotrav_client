import { FC } from 'react';

interface HotelIconProps {
    className?: string;
}

const HotelIcon: FC<HotelIconProps> = ({ className }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M5 3v18M9 3v18M15 3v18M19 3v18M2 7h20M5 12h14M5 17h14" />
        </svg>
    );
};

export default HotelIcon;
