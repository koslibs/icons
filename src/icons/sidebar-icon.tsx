import { type SVGProps } from 'react';

export const SidebarIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M5 2.25H13C14.5188 2.25 15.75 3.4812 15.75 5V13C15.75 14.5188 14.5188 15.75 13 15.75H5C3.4812 15.75 2.25 14.5188 2.25 13V5C2.25 3.4812 3.4812 2.25 5 2.25Z"
            strokeLinecap="round"
            stroke="currentColor"
        />
        <path
            d="M6.75 2.25V15.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="currentColor"
        />
    </svg>
);

export default SidebarIcon;
