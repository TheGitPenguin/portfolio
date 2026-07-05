"use client";
import Color from "color";
import SplitScreen from "@/components/split-screen/SplitScreen";
import summary from "./summary.module.scss";

function Info() {
  return (
    <div className={`${summary.info} ${summary.infoMain}`}>
      <p className={summary.floatingText}>Florian</p>
      <p className={summary.info}>
        Récemment diplômé et animé par l'envie de créer, je cherche à rejoindre
        une équipe dynamique pour concevoir des solutions innovantes,
        approfondir mes compétences et grandir techniquement.
      </p>
    </div>
  );
}

export default function Summary() {
  return (
    <main className={summary.main}>
      <SplitScreen
        color={Color("#7FE2E9")}
        darkColor={Color("#68a5aa")}
        elements={<Info />}
        iconSrc={"/icon.svg"}
        iconAlt="Summary icon"
      />
    </main>
  );
}
