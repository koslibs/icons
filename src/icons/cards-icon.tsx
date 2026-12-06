import { type SVGProps } from 'react';

export const CardsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        role="img"
        focusable="false"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        strokeWidth="1"
        {...props}
    >
        <path
            d="M1.5 5.25V12.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        />
        <path
            d="M4.5 3.75V14.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        />
        <path
            d="M9 2.25H15C15.8284 2.25 16.5 2.92157 16.5 3.75V14.25C16.5 15.0784 15.8284 15.75 15 15.75H9C8.17157 15.75 7.5 15.0784 7.5 14.25V3.75C7.5 2.92157 8.17157 2.25 9 2.25Z"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        />
    </svg>
);

export default CardsIcon;
