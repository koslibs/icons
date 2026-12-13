import { type SVGProps } from 'react';

export const FlagFilledIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M3 16V2.00002ZM3 2.00002C7 1.87159e-05 11 4.00002 15 2.00002V9.50002C11 11.5 7 7.50002 3 9.50002V2.00002Z"
            fill="currentColor"
        />
        <path
            d="M3 16V2.00002M3 2.00002C7 1.87159e-05 11 4.00002 15 2.00002V9.50002C11 11.5 7 7.50002 3 9.50002V2.00002Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default FlagFilledIcon;
