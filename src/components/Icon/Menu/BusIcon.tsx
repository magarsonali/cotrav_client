import { FC } from 'react';

interface BusIconProps {
    className?: string;
}

const BusIcon: FC<BusIconProps> = ({ className }) => {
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
            <path d="M18 6H6c-1.1 0-1.9.9-1.9 2L4 18c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM4.5 13.5h15M7.5 6H9M14.5 6h-2M9 6v3M15 6v3" />
        </svg>
    );
};

export default BusIcon;
