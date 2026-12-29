export default function DevotionalPlaceholder({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Open Bible and cross placeholder for ${title}`}
      className={`grid place-items-center overflow-hidden bg-[linear-gradient(135deg,#173b35_0%,#31564e_55%,#c9a95c_130%)] ${className}`}
    >
      <svg
        viewBox="0 0 360 260"
        fill="none"
        aria-hidden="true"
        className="h-[78%] w-[78%]"
      >
        <circle cx="180" cy="130" r="118" fill="#f7f1df" fillOpacity=".12" />
        <circle cx="180" cy="130" r="92" stroke="#e6cf96" strokeWidth="2" strokeOpacity=".8" />
        <path d="M180 34V132" stroke="#e6cf96" strokeWidth="8" strokeLinecap="round" />
        <path d="M140 73H220" stroke="#e6cf96" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M180 194c-30-20-64-22-105-10v-82c41-12 75-10 105 10v82Z"
          fill="#fffaf0"
          stroke="#d7b66b"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M180 194c30-20 64-22 105-10v-82c-41-12-75-10-105 10v82Z"
          fill="#fffaf0"
          stroke="#d7b66b"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M180 112v82" stroke="#c9a95c" strokeWidth="2" />
        <path d="M94 119c24-5 48-2 70 8M266 119c-24-5-48-2-70 8" stroke="#b89a55" strokeWidth="2" />
      </svg>
    </div>
  );
}
