import Link from "next/link";
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Lifeline home">
      <svg
        width="39"
        height="39"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 35S4 25.2 4 14.5C4 8.6 8.3 5 13.3 5c3.1 0 5.5 1.7 6.7 4 1.5-2.3 3.9-4 7-4 5 0 9 3.6 9 9.5C36 25.2 20 35 20 35Z"
          fill="currentColor"
        />
        <path
          d="M6 20h8l3-7 4 14 3-8h10"
          stroke="#fff9f0"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        Lifeline<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
