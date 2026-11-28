const BrandLogo = ({ className = "" }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Circular Medical Cross + Upward Growth Arrow */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="#3b82f6"
          strokeWidth="2.2"
          fill="white"
        />
        {/* Medical Cross */}
        <path
          d="M16 9H24V16H31V24H24V31H16V24H9V16H16V9Z"
          fill="#3b82f6"
        />
        {/* Upward Growth Arrow */}
        <path
          d="M8.5 23.5H14.5L19.5 18L24 18.5L29.5 12.5"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 12H30V16.5"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-[22px] font-black tracking-tight text-[#3b82f6] leading-[0.95]">
          CUReX
        </span>
        <span className="text-[9.5px] font-extrabold tracking-[0.26em] text-[#3b82f6] mt-0.5">
          MARKETING
        </span>
      </div>
    </div>
  );
};

export default BrandLogo;
