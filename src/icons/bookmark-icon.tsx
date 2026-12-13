import { type SVGProps } from 'react';

export const BookmarkIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M3.75 15.75V3.75C3.75 3.3375 3.89688 2.98438 4.19063 2.69063C4.48438 2.39688 4.8375 2.25 5.25 2.25H12.75C13.1625 2.25 13.5156 2.39688 13.8094 2.69063C14.1031 2.98438 14.25 3.3375 14.25 3.75V15.75L9 13.5L3.75 15.75ZM5.25 13.4625L9 11.85L12.75 13.4625V3.75H5.25V13.4625Z"
            fill="currentColor"
        />
    </svg>
);

export default BookmarkIcon;
