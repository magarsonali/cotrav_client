import { FC } from 'react';

interface TaxiIconProps {
    className?: string;
}

const TaxiIcon: FC<TaxiIconProps> = ({ className }) => {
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
            <path d="M13 7H15V6C15 4.34315 13.6569 3 12 3C10.3431 3 9 4.34315 9 6V7H11M15 7H16C17.1046 7 18 7.89543 18 9V19C18 20.1046 17.1046 21 16 21H8C6.89543 21 6 20.1046 6 19V9C6 7.89543 6.89543 7 8 7H9M11 7V5C11 3.89543 11.8954 3 13 3V3C14.1046 3 15 3.89543 15 5V7H11Z" />
            <path d="M7 17H17" />
            <path d="M6 14L8.5 10H15.5L18 14" />
        </svg>
    );
};

export default TaxiIcon;
