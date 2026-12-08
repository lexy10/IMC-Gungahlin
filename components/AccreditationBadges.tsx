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
    // A wide lockup: drawn larger than the other badges so the required
    // "An Australian Government Initiative" line stays legible. Wraps to its
    // own line below lg; sits in the row from lg up (a little smaller between
    // 1024 and 1279px so the row fits). Note this project's xl is 1440px, hence
    // the explicit 1280px step. Never recolour or crop it (PHN logo guidelines).
    imageClassName: "h-auto w-64 sm:w-[26rem] lg:h-28 lg:w-auto min-[1280px]:h-32",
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
          <div key={key} className={cardClassName}>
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
