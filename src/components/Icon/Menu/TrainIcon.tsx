import { FC } from 'react';

interface TrainIconProps {
    className?: string;
}

const TrainIcon: FC<TrainIconProps> = ({ className }) => {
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
            <circle cx="8" cy="15" r="4" />
            <circle cx="16" cy="15" r="4" />
            <line x1="10" y1="18" x2="14" y2="18" />
            <line x1="8" y1="3" x2="21" y2="3" />
            <line x1="21" y1="8" x2="3" y2="8" />
            <line x1="3" y1="13" x2="18" y2="13" />
        </svg>
    );
};

export default TrainIcon;
