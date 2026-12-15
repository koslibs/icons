import { type SVGProps } from 'react';

export const CopyIcon = (props: SVGProps<SVGSVGElement>) => (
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
            d="M3.375 11.8125C2.92745 11.8125 2.49822 11.6347 2.18176 11.3182C1.86529 11.0018 1.6875 10.5726 1.6875 10.125V3.375C1.6875 2.92745 1.86529 2.49822 2.18176 2.18176C2.49822 1.86529 2.92745 1.6875 3.375 1.6875H10.125C10.5726 1.6875 11.0018 1.86529 11.3182 2.18176C11.6347 2.49822 11.8125 2.92745 11.8125 3.375"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M7.875 6.1875H14.625C15.557 6.1875 16.3125 6.94302 16.3125 7.875V14.625C16.3125 15.557 15.557 16.3125 14.625 16.3125H7.875C6.94302 16.3125 6.1875 15.557 6.1875 14.625V7.875C6.1875 6.94302 6.94302 6.1875 7.875 6.1875Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default CopyIcon;
