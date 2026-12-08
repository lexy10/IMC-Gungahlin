import Image from "next/image";

export type BadgeKey = "medicare" | "bulk-billing" | "skin-cancer" | "phn";

interface Badge {
  src: string;
  alt: string;
  /** Intrinsic size, for logos that aren't the standard badge shape. */
  width?: number;
  height?: number;
  /** Replaces the shared image classes for this badge only. */
  imageClassName?: string;
  /** Replaces the shared card classes for this badge only. */
  cardClassName?: string;
}

const BADGES: Record<BadgeKey, Badge> = {
  medicare: {
    src: "/images/badge-medicare.png",
    alt: "Medicare",
  },
  "bulk-billing": {
    src: "/images/badge-bulk-billing.png",
    alt: "Medicare Bulk Billing Practice",
  },
  "skin-cancer": {
    src: "/images/badge-skin-cancer.png",
    alt: "Accredited Skin Cancer Doctor — Skin Cancer College Australasia",
  },
  phn: {
    src: "/images/phn-act-capital-health-network.jpg",
    alt: "PHN ACT and Capital Health Network — An Australian Government Initiative",
    width: 1280,
    height: 426,
    // The image has its own white margin built in, so its card gets less
    // padding (py-1 + h-20 = 88px, the same as the other cards' p-3 + h-16).
    // The cards line up while the logo stays large enough for its "An
    // Australian Government Initiative" line. Never recolour or crop it
    // (PHN logo guidelines).
    cardClassName: "rounded-md bg-white px-3 py-1 shadow-sm ring-1 ring-neutral-200",
    imageClassName: "h-20 w-auto",
  },
};

interface AccreditationBadgesProps {
  /** Which badges to show. Defaults to all three. */
  badges?: BadgeKey[];
  /** Extra classes for the wrapping flex container. */
  className?: string;
  /** Classes for each badge card. */
  cardClassName?: string;
  /** Classes for each image. */
  imageClassName?: string;
}

export default function AccreditationBadges({
  badges = ["medicare", "bulk-billing", "skin-cancer"],
  className = "",
  cardClassName = "rounded-md bg-white p-3 shadow-sm ring-1 ring-neutral-200",
  imageClassName = "h-16 w-auto object-contain",
}: AccreditationBadgesProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-6 sm:gap-10 ${className}`}
    >
      {badges.map((key) => {
        const badge = BADGES[key];
        return (
          <div key={key} className={badge.cardClassName ?? cardClassName}>
            <Image
              src={badge.src}
              alt={badge.alt}
              width={badge.width ?? 140}
              height={badge.height ?? 80}
              className={badge.imageClassName ?? imageClassName}
            />
          </div>
        );
      })}
    </div>
  );
}
