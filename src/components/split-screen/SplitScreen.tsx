"use client";
import type { ColorInstance } from "color";
import type { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import { Activity, type JSX, useEffect, useState } from "react";
import splitScreen from "./splitScreen.module.scss";

type splitScreenProps = {
  iconSrc?: string | StaticImport;
  iconAlt?: string;
  elements?: JSX.Element;
  color?: ColorInstance;
  darkColor?: ColorInstance;
  imagePosition?: "left" | "right";
};

export default function SplitScreen({
  iconSrc,
  elements,
  iconAlt,
  color,
  darkColor,
  imagePosition = "left",
}: splitScreenProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    setIsDark(mediaQuery.matches);

    // Handler that works for both listener types
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // e.matches is available in both MediaQueryListEvent and MediaQueryList
      setIsDark(e.matches);
    };

    // Add compatibility listener fallback for older browsers (e.g. Safari < 14)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  const currentColor = isDark
    ? darkColor?.hex() || "#000000"
    : color?.hex() || "#ffffff";

  return (
    <main
      className={`${splitScreen.main} ${imagePosition === "right" ? splitScreen.reversed : ""}`}
    >
      <div className={splitScreen.leftPart}>
        <Activity mode={iconAlt && iconAlt ? "visible" : "hidden"}>
          <Image
            className={splitScreen.image}
            priority
            src={iconSrc || "/unknownImage.svg"}
            alt={iconAlt || "The Image is unknown"}
            width={550}
            height={550}
          />
        </Activity>
      </div>
      <div
        style={{ backgroundColor: currentColor }}
        className={splitScreen.contentPart}
      >
        {elements}
      </div>
    </main>
  );
}
