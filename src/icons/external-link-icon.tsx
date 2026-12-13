import { type SVGProps } from 'react';

export const ExternalLinkIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M7.5 2.25H4.25C3.71957 2.25 3.21086 2.46071 2.83579 2.83579C2.46071 3.21086 2.25 3.71957 2.25 4.25V13.75C2.25 14.2804 2.46071 14.7891 2.83579 15.1642C3.21086 15.5393 3.71957 15.75 4.25 15.75H13.75C14.2804 15.75 14.7891 15.5393 15.1642 15.1642C15.5393 14.7891 15.75 14.2804 15.75 13.75V10.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M8.25 9.75L15.75 2.25M15.75 7.5V2.25H10.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default ExternalLinkIcon;
