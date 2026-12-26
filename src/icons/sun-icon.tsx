import { type SVGProps } from 'react';

export const SunIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M12.5 9C12.5 10.933 10.933 12.5 9 12.5C7.067 12.5 5.5 10.933 5.5 9C5.5 7.067 7.067 5.5 9 5.5C10.933 5.5 12.5 7.067 12.5 9Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M9 3.5V1.5M12.8891 5.11091L14.3033 3.6967M14.5 9H16.5M12.8891 12.8891L14.3033 14.3033M9 14.5V16.5M5.11091 12.8891L3.6967 14.3033M3.5 9H1.5M5.11091 5.11091L3.6967 3.6967"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default SunIcon;
