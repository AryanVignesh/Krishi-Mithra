import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-2 0-4.5-1.5-4.5-1.5s-2-2.5-1-5.5c-1.5-2.5.5-5.5.5-5.5s-2-2.5-1-5.5C7.5 1.5 10 0 12 0c2 0 4.5 1.5 4.5 1.5s2 2.5 1 5.5c1.5 2.5-.5 5.5-.5 5.5s2 2.5 1 5.5c-1.5 3-4.5 1.5-4.5 1.5z" />
      <path d="M12 22V0" />
    </svg>
  );
}
