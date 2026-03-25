import type { ServiceItem } from "@/lib/services";

type Props = { name: ServiceItem["icon"]; className?: string };

export function ServiceIcon({ name, className }: Props) {
  const common = {
    className,
    width: 28,
    height: 28,
    viewBox: "0 0 24 24" as const,
  };

  switch (name) {
    case "urn":
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
          <path d="M7 7h10v2a5 5 0 0 1-10 0V7Z" />
          <path d="M9 21h6" />
          <path d="M12 14v7" />
        </svg>
      );
    case "car":
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M8 17h8l1-2h2v-3l-2-4H5l-2 4v3h2l1 2Z" />
          <circle cx="8" cy="17" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="16" cy="17" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "flower":
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 3v3M12 18v3M5 12H2M22 12h-3M6.5 6.5l-2-2M19.5 17.5l-2-2M19.5 6.5l-2 2M6.5 17.5l-2-2" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "stone":
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M5 20h14l-2-6H7l-2 6Z" />
          <path d="M7 14 9 8h6l2 6" />
        </svg>
      );
    case "document":
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M8 4h6l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
          <path d="M14 4v4h4" />
          <path d="M9 13h6M9 17h4" />
        </svg>
      );
    case "hands":
    default:
      return (
        <svg
          {...common}
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M8 11V8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3" />
          <path d="M7 11v.5A4.5 4.5 0 0 0 11.5 16h1A4.5 4.5 0 0 0 17 11.5V11" />
          <path d="M5 20h14" />
        </svg>
      );
  }
}
