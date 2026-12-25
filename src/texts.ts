// Generated from fpvdrone.racing site data by the maintainer. Do not edit by hand.
export type Locale = "en" | "ro";
export const TEXTS = {
  "slug": "thrust-to-weight-calculator",
  "url": {
    "en": "https://fpvdrone.racing/tools/thrust-to-weight-calculator",
    "ro": "https://fpvdrone.racing/ro/tools/thrust-to-weight-calculator"
  },
  "sources": [
    {
      "label": "Oscar Liang: how to choose FPV drone motors (thrust requirements)",
      "url": "https://oscarliang.com/motors/"
    },
    {
      "label": "Thrust-to-weight ratio (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Thrust-to-weight_ratio"
    }
  ],
  "en": {
    "title": "Thrust-to-Weight Ratio Calculator for Drones",
    "intro": "Enter the maximum thrust of one motor with your propeller, the number of motors and the all-up weight. The calculator returns the thrust-to-weight ratio, the share of thrust needed to hover, the flying style the ratio suits and the thrust per motor you would need for other styles.",
    "howItWorks": [
      "Thrust-to-weight ratio = total maximum thrust ÷ all-up weight. Total thrust is the maximum thrust of one motor, taken from its thrust table for your propeller and battery, multiplied by the number of motors. Four motors at 1500 g on a 650 g quad give 6000 ÷ 650 = 9.2:1.",
      "The share of maximum thrust needed to hover is 1 ÷ ratio. At 2:1 the motors work at half of their maximum thrust just to hold the craft in the air; at 5:1 they need a fifth.",
      "The verdict follows published rules of thumb: at least 2:1 to fly at all, 3:1 to 5:1 for cinematic flying and cruising, 5:1 and more for freestyle, 10:1 and more for racing."
    ],
    "factorsTitle": "Real results can differ. They depend on:",
    "factors": [
      "Thrust tables are measured on a bench in still air. In flight, thrust falls as speed rises, and frame arms block part of the airflow.",
      "Battery voltage: thrust figures are given for a set voltage and drop as the pack sags and empties.",
      "The exact propeller. A different pitch, blade count or brand changes thrust and current a lot.",
      "Whether the battery and ESCs can deliver the current that maximum thrust needs.",
      "Air density: altitude and heat reduce thrust.",
      "The real all-up weight, including the battery, camera, mounts and filters.",
      "Pilot skill and tuning. A high ratio is harder to control precisely, and the style limits are rules of thumb, not standards."
    ],
    "disclaimer": "This calculator gives an estimate for planning only. Test a new build carefully in a safe, open place before you fly near people or property. fpvdrone.racing accepts no liability for decisions or results based on these numbers."
  },
  "ro": {
    "title": "Calculator raport tracțiune-greutate pentru drone",
    "intro": "Introdu tracțiunea maximă a unui motor cu elicea ta, numărul de motoare și greutatea totală. Calculatorul îți arată raportul tracțiune-greutate, partea din tracțiune necesară la staționare, stilul de zbor pentru care se potrivește raportul și tracțiunea pe motor de care ai avea nevoie pentru alte stiluri.",
    "howItWorks": [
      "Raportul tracțiune-greutate = tracțiunea maximă totală ÷ greutatea totală. Tracțiunea totală este tracțiunea maximă a unui motor, luată din tabelul lui de tracțiune pentru elicea și bateria ta, înmulțită cu numărul de motoare. Patru motoare a câte 1500 g pe o dronă de 650 g dau 6000 ÷ 650 = 9,2:1.",
      "Partea din tracțiunea maximă necesară la staționare este 1 ÷ raport. La 2:1 motoarele lucrează la jumătate din tracțiunea maximă doar ca să țină aparatul în aer; la 5:1 au nevoie de o cincime.",
      "Verdictul urmează reguli practice publicate: cel puțin 2:1 ca să zboare, 3:1 până la 5:1 pentru zbor cinematic și croazieră, 5:1 și peste pentru freestyle, 10:1 și peste pentru curse."
    ],
    "factorsTitle": "Rezultatele reale pot diferi. Ele depind de:",
    "factors": [
      "Tabelele de tracțiune se măsoară pe stand, în aer liniștit. În zbor, tracțiunea scade odată cu viteza, iar brațele cadrului blochează o parte din fluxul de aer.",
      "Tensiunea bateriei: cifrele de tracțiune sunt date pentru o anumită tensiune și scad pe măsură ce acumulatorul se descarcă.",
      "Elicea exactă. Alt pas, alt număr de pale sau altă marcă schimbă mult tracțiunea și curentul.",
      "Dacă bateria și ESC-urile pot da curentul cerut de tracțiunea maximă.",
      "Densitatea aerului: altitudinea și căldura reduc tracțiunea.",
      "Greutatea totală reală, cu baterie, cameră, suporturi și filtre.",
      "Experiența pilotului și reglajele. Un raport mare este mai greu de controlat precis, iar limitele pe stiluri sunt reguli practice, nu standarde."
    ],
    "disclaimer": "Calculatorul oferă o estimare doar pentru planificare. Testează cu grijă o construcție nouă într-un loc sigur și deschis, înainte să zbori aproape de oameni sau bunuri. fpvdrone.racing nu își asumă răspunderea pentru decizii sau rezultate bazate pe aceste cifre."
  }
} as const;
