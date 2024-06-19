import { FC } from 'react';

interface FlightIconProps {
    className?: string;
}

const FlightIcon: FC<FlightIconProps> = ({ className }) => {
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
            <path d="M21 12.5L3 12.5" />
            <path d="M21 5.5L3 5.5" />
            <path d="M10.5 3.5L3 12.5L10.5 21.5L10.5 15.5" />
            <path d="M14.5 15.5L21 6.5L14.5 3.5V9.5" />
        </svg>
    );
};

export default FlightIcon;
