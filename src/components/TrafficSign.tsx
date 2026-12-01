import { useId, useState } from "react";
import type { SignKey } from "../data/types";
import { EXAM_SIGN_SLUG, signImageUrl } from "../data/traffic-signs";

/**
 * Karayolları Genel Müdürlüğü (KGM) standartlarına birebir uyumlu,
 * reflektif kenarlıklı, anatomik piktogramlı vektör trafik işaret levhaları.
 */

const RED = "#d61a21";
const BLUE = "#0e56b5";
const YELLOW = "#f5be0b";
const INK = "#14161a";

type Kind = "warning" | "round" | "mandatory" | "info" | "custom";

function SignDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
        <stop offset="45%" stopColor="#ffffff" stopOpacity="0.04" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
      </linearGradient>
    </defs>
  );
}

/** KGM Tehlike Uyarı Levhası (Eşkenar Üçgen + Dış Beyaz Reflektif Şerit) */
function Warning({ children, sheenId }: { children: React.ReactNode; sheenId: string }) {
  return (
    <g>
      {/* Dış ince beyaz reflektif kenar + ince metalik gölge konturu */}
      <polygon
        points="50,6 95.5,87 4.5,87"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Kırmızı ana çerçeve */}
      <polygon
        points="50,10.5 91.5,84.5 8.5,84.5"
        fill="#ffffff"
        stroke={RED}
        strokeWidth="8.2"
        strokeLinejoin="round"
      />
      {children}
      {/* Hafif reflektif yüzey parıltısı */}
      <polygon
        points="50,6 95.5,87 4.5,87"
        fill={`url(#${sheenId})`}
        strokeLinejoin="round"
        style={{ pointerEvents: "none" }}
      />
    </g>
  );
}

/** KGM Tanzim / Yasaklama Levhası (Daire + Beyaz Reflektif Dış Kenar) */
function Round({ children, fill = "#ffffff", sheenId }: { children?: React.ReactNode; fill?: string; sheenId: string }) {
  return (
    <g>
      <circle cx="50" cy="50" r="46.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="41" fill={fill} stroke={RED} strokeWidth="9.5" />
      {children}
      <circle cx="50" cy="50" r="46.5" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
    </g>
  );
}

/** KGM Mecburi Yön Levhası (Mavi Daire + Beyaz İç Halka) */
function Mandatory({ children, sheenId }: { children: React.ReactNode; sheenId: string }) {
  return (
    <g>
      <circle cx="50" cy="50" r="46.5" fill={BLUE} stroke="#e2e8f0" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="42.5" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.92" />
      {children}
      <circle cx="50" cy="50" r="46.5" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
    </g>
  );
}

/** KGM Bilgi İşareti (Mavi Kare + Beyaz İç Çerçeve) */
function Info({ children, sheenId }: { children: React.ReactNode; sheenId: string }) {
  return (
    <g>
      <rect x="4" y="4" width="92" height="92" rx="11" fill={BLUE} stroke="#e2e8f0" strokeWidth="2" />
      <rect x="8.5" y="8.5" width="83" height="83" rx="7.5" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.92" />
      {children}
      <rect x="4" y="4" width="92" height="92" rx="11" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
    </g>
  );
}

const Slash = ({ color = RED }: { color?: string }) => (
  <line x1="21" y1="21" x2="79" y2="79" stroke={color} strokeWidth="8.5" strokeLinecap="butt" />
);

/** Gerçek KGM Piktogram Standardı: Anatomik Yürüyen Yaya Silüeti */
function Pedestrian({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} fill={INK}>
      {/* Baş */}
      <circle cx="1.2" cy="-21.5" r="3.4" />
      {/* Gövde & Omuz */}
      <path d="M-2.2 -16.8 C-1 -17.4 2.4 -17.4 3.4 -15.8 L4.4 -6.8 L-2.4 -6.8 Z" />
      {/* Ön Kol (ileri uzanan) */}
      <path d="M2.2 -15.6 L7.6 -10.8 L6.2 -9.1 L1.2 -13.2 Z" />
      {/* Arka Kol */}
      <path d="M-1.5 -15.2 L-6.8 -10.2 L-5.2 -8.6 L-0.4 -12.8 Z" />
      {/* Ön Bacak (adım atan) */}
      <path d="M0.8 -7.4 L6.4 0.5 L4.1 2.2 L-1.2 -5.8 Z" />
      {/* Arka Bacak */}
      <path d="M-1.6 -7.4 L-6.8 1.6 L-4.3 2.8 L0.8 -5.4 Z" />
    </g>
  );
}

/** Gerçek KGM Arka Profil Otomobil Silüeti */
function CarRear({ x, y, color = INK, scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
      {/* Tavan ve cam silüeti */}
      <path d="M-10.5 -5.5 L-7.8 -13.5 C-7.3 -14.8 -6 -15.5 -4.4 -15.5 H4.4 C6 -15.5 7.3 -14.8 7.8 -13.5 L10.5 -5.5 Z" />
      {/* Arka cam boşluğu */}
      <path d="M-7.8 -6.4 L-6 -12.4 H6 L7.8 -6.4 Z" fill="#ffffff" />
      {/* Gövde tampon */}
      <rect x="-13.5" y="-6.2" width="27" height="10.2" rx="2.6" />
      {/* Far / stop detayı */}
      <circle cx="-9.2" cy="-1.5" r="1.5" fill="#ffffff" />
      <circle cx="9.2" cy="-1.5" r="1.5" fill="#ffffff" />
      {/* Tekerlekler */}
      <rect x="-11.5" y="3.5" width="5.2" height="5" rx="1.4" />
      <rect x="6.3" y="3.5" width="5.2" height="5" rx="1.4" />
    </g>
  );
}

function renderSignBody(name: SignKey, sheenId: string): React.ReactNode {
  switch (name) {
    case "tehlikeli-viraj-saga":
      return (
        <Warning sheenId={sheenId}>
          <path
            d="M42 77 V58 C42 53.5 44.5 51 48.5 49 L57 44.5"
            fill="none"
            stroke={INK}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="51,36 65,40.5 57,52.5" fill={INK} />
        </Warning>
      );

    case "tehlikeli-viraj-sola":
      return (
        <Warning sheenId={sheenId}>
          <path
            d="M58 77 V58 C58 53.5 55.5 51 51.5 49 L43 44.5"
            fill="none"
            stroke={INK}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="49,36 35,40.5 43,52.5" fill={INK} />
        </Warning>
      );

    case "kaygan-yol":
      return (
        <Warning sheenId={sheenId}>
          <CarRear x={50} y={49} scale={0.86} />
          <path
            d="M39 77.5 C34 73 45 68 39.5 62.5 C37 60 40 58 41.5 56.5 M61 77.5 C56 73 67 68 61.5 62.5 C59 60 62 58 63.5 56.5"
            fill="none"
            stroke={INK}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </Warning>
      );

    case "yaya-gecidi-uyari":
      return (
        <Warning sheenId={sheenId}>
          <Pedestrian x={50} y={67} scale={1.08} />
          <g fill={INK}>
            <rect x="28" y="74" width="6.5" height="3.6" rx="0.6" />
            <rect x="37.5" y="74" width="6.5" height="3.6" rx="0.6" />
            <rect x="47" y="74" width="6.5" height="3.6" rx="0.6" />
            <rect x="56.5" y="74" width="6.5" height="3.6" rx="0.6" />
            <rect x="66" y="74" width="6.5" height="3.6" rx="0.6" />
          </g>
        </Warning>
      );

    case "okul-gecidi":
      return (
        <Warning sheenId={sheenId}>
          <Pedestrian x={42} y={73} scale={1.08} />
          {/* Okul çantası detayı */}
          <rect x="34.5" y="57.5" width="4.2" height="6.8" rx="1.2" fill={INK} />
          <Pedestrian x={59} y={74} scale={0.84} />
        </Warning>
      );

    case "yol-calismasi":
      return (
        <Warning sheenId={sheenId}>
          {/* Eğilmiş kürek tutan yol işçisi */}
          <g fill={INK}>
            <circle cx="43" cy="46" r="3.4" />
            <path d="M40 51.5 L47.5 53.5 L46 63.5 L38.5 62 Z" />
            {/* Bacaklar */}
            <path d="M40 62 L35.5 76 H38.8 L42.5 64 Z" />
            <path d="M44.5 62.5 L49.5 76 H46.2 L42 64.5 Z" />
            {/* Kollar + Kürek sapı */}
            <path d="M45 53 L54 61 L52.2 63 L43.5 55.5 Z" />
            <line x1="47" y1="58" x2="60.5" y2="71" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            {/* Toprak / Çakıl yığını */}
            <path d="M53.5 77 Q62 63.5 73 77 Z" />
          </g>
        </Warning>
      );

    case "kontrolsuz-demiryolu":
      return (
        <Warning sheenId={sheenId}>
          <g fill={INK}>
            {/* Duman bulutu */}
            <circle cx="38" cy="45" r="2.8" />
            <circle cx="44" cy="42.5" r="3.4" />
            <circle cx="51" cy="41" r="4" />
            {/* Lokomotif kazanı & kabin */}
            <rect x="32" y="57" width="26" height="12.5" rx="1.5" />
            <rect x="53" y="48.5" width="13.5" height="21" rx="1.2" />
            <rect x="55.8" y="51.5" width="7.8" height="6.5" rx="0.8" fill="#ffffff" />
            {/* Baca */}
            <path d="M35.5 57 L34.5 49 H40.5 L39.5 57 Z" />
            {/* Ön tampon */}
            <polygon points="32,69.5 26,74 32,74" />
            {/* Tekerlekler */}
            <circle cx="38" cy="73" r="3.8" />
            <circle cx="48" cy="73" r="3.8" />
            <circle cx="60" cy="73" r="3.8" />
            {/* Ray */}
            <rect x="26" y="77.2" width="48" height="2" rx="0.8" />
          </g>
        </Warning>
      );

    case "kontrollu-demiryolu":
      return (
        <Warning sheenId={sheenId}>
          <g fill={INK}>
            <rect x="26" y="53" width="48" height="4.8" rx="1" />
            <rect x="26" y="64" width="48" height="4.8" rx="1" />
            <rect x="30" y="48" width="4.5" height="28" rx="1" />
            <rect x="40" y="49.5" width="3.8" height="25" rx="0.8" />
            <rect x="48.1" y="49.5" width="3.8" height="25" rx="0.8" />
            <rect x="56.2" y="49.5" width="3.8" height="25" rx="0.8" />
            <rect x="65.5" y="48" width="4.5" height="28" rx="1" />
          </g>
        </Warning>
      );

    case "kontrolsuz-kavsak":
      return (
        <Warning sheenId={sheenId}>
          <path d="M37.5 47.5 L62.5 72.5 M62.5 47.5 L37.5 72.5" stroke={INK} strokeWidth="7.5" strokeLinecap="butt" />
        </Warning>
      );

    case "isikli-isaret-cihazi":
      return (
        <Warning sheenId={sheenId}>
          <rect x="41.5" y="37" width="17" height="42" rx="4.5" fill={INK} />
          <circle cx="50" cy="46.5" r="4.6" fill="#ef2b2d" />
          <circle cx="50" cy="58" r="4.6" fill="#f7b500" />
          <circle cx="50" cy="69.5" r="4.6" fill="#1fa848" />
        </Warning>
      );

    case "iki-yonlu-trafik":
      return (
        <Warning sheenId={sheenId}>
          <path d="M41.5 76 V50" stroke={INK} strokeWidth="5.2" />
          <polygon points="41.5,39 34,51.5 49,51.5" fill={INK} />
          <path d="M58.5 44 V70" stroke={INK} strokeWidth="5.2" />
          <polygon points="58.5,80 51,67.5 66,67.5" fill={INK} />
        </Warning>
      );

    case "dikkat":
      return (
        <Warning sheenId={sheenId}>
          <path d="M46 39 C46 37.2 47.6 36 50 36 C52.4 36 54 37.2 54 39 L52.5 64 C52.4 65.5 51.3 66.5 50 66.5 C48.7 66.5 47.6 65.5 47.5 64 Z" fill={INK} />
          <circle cx="50" cy="73.8" r="4.3" fill={INK} />
        </Warning>
      );

    case "daralan-kaplama":
      return (
        <Warning sheenId={sheenId}>
          <path d="M34 78 V65 L43 53 V39 M66 78 V65 L57 53 V39" fill="none" stroke={INK} strokeWidth="5.5" strokeLinejoin="round" />
        </Warning>
      );

    case "egimli-yol-inis":
      return (
        <Warning sheenId={sheenId}>
          <polygon points="24,78 76,78 24,52" fill={INK} />
          <text
            x="55"
            y="60"
            fontSize="12.5"
            fontWeight="900"
            fill={INK}
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            transform="rotate(24 55 58)"
          >
            %10
          </text>
        </Warning>
      );

    case "yol-ver":
      return (
        <g>
          <polygon points="4.5,12 95.5,12 50,92" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="9,15 91,15 50,87" fill="#ffffff" stroke={RED} strokeWidth="9" strokeLinejoin="round" />
          <polygon points="4.5,12 95.5,12 50,92" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
        </g>
      );

    case "dur":
      return (
        <g>
          <polygon points="30.5,4 69.5,4 96,30.5 96,69.5 69.5,96 30.5,96 4,69.5 4,30.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <polygon points="32,7.5 68,7.5 92.5,32 92.5,68 68,92.5 32,92.5 7.5,68 7.5,32" fill={RED} />
          <text
            x="50"
            y="60.5"
            fontSize="29"
            fontWeight="900"
            letterSpacing="1"
            fill="#ffffff"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            DUR
          </text>
          <polygon points="30.5,4 69.5,4 96,30.5 96,69.5 69.5,96 30.5,96 4,69.5 4,30.5" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
        </g>
      );

    case "girisi-olmayan-yol":
      return (
        <g>
          <circle cx="50" cy="50" r="46.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="43.5" fill={RED} />
          <rect x="16" y="42" width="68" height="16" rx="2" fill="#ffffff" />
          <circle cx="50" cy="50" r="46.5" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
        </g>
      );

    case "tasit-trafigine-kapali":
      return <Round sheenId={sheenId} />;

    case "park-yasak":
      return (
        <Round fill={BLUE} sheenId={sheenId}>
          <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="9.5" />
        </Round>
      );

    case "duraklama-ve-park-yasak":
      return (
        <Round fill={BLUE} sheenId={sheenId}>
          <path d="M21 21 L79 79 M79 21 L21 79" stroke={RED} strokeWidth="9.5" />
        </Round>
      );

    case "hiz-siniri-50":
      return (
        <Round sheenId={sheenId}>
          <text
            x="50"
            y="63.5"
            fontSize="38"
            fontWeight="900"
            letterSpacing="-1.5"
            fill={INK}
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            50
          </text>
        </Round>
      );

    case "sola-donulmez":
      return (
        <Round sheenId={sheenId}>
          <path d="M58 75 V49 Q58 41 50 41 H37" fill="none" stroke={INK} strokeWidth="7.5" />
          <polygon points="39,29.5 25,41 39,52.5" fill={INK} />
          <Slash />
        </Round>
      );

    case "saga-donulmez":
      return (
        <Round sheenId={sheenId}>
          <path d="M42 75 V49 Q42 41 50 41 H63" fill="none" stroke={INK} strokeWidth="7.5" />
          <polygon points="61,29.5 75,41 61,52.5" fill={INK} />
          <Slash />
        </Round>
      );

    case "u-donusu-yasak":
      return (
        <Round sheenId={sheenId}>
          <path d="M60 75 V44 Q60 30 48 30 Q36 30 36 44 V58" fill="none" stroke={INK} strokeWidth="7" />
          <polygon points="26,55 46,55 36,69" fill={INK} />
          <Slash />
        </Round>
      );

    case "gecme-yasagi":
      return (
        <Round sheenId={sheenId}>
          <CarRear x={36} y={54} color={RED} scale={0.78} />
          <CarRear x={64} y={54} color={INK} scale={0.78} />
        </Round>
      );

    case "korna-yasak":
      return (
        <Round sheenId={sheenId}>
          {/* Klasik KGM klakson trompet silüeti */}
          <path
            d="M27 52 C27 45 31 44 35 46 L56 41 L69 32 V68 L56 59 L35 54 C31 56 27 55 27 52 Z"
            fill={INK}
          />
          <circle cx="30" cy="50" r="4.5" fill={INK} />
          <Slash />
        </Round>
      );

    case "mecburi-sag":
      return (
        <Mandatory sheenId={sheenId}>
          <path d="M22 50 H60" stroke="#ffffff" strokeWidth="11" />
          <polygon points="56,31 80,50 56,69" fill="#ffffff" />
        </Mandatory>
      );

    case "mecburi-ileri":
      return (
        <Mandatory sheenId={sheenId}>
          <path d="M50 79 V41" stroke="#ffffff" strokeWidth="11" />
          <polygon points="31,45 50,21 69,45" fill="#ffffff" />
        </Mandatory>
      );

    case "donel-kavsak":
      return (
        <Mandatory sheenId={sheenId}>
          <g fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round">
            <path d="M33 38 A21 21 0 0 1 60 30" />
            <path d="M70 50 A21 21 0 0 1 56 70" />
            <path d="M38 69 A21 21 0 0 1 29 48" />
          </g>
          <g fill="#ffffff">
            <polygon points="57,21 71,33 55,39" />
            <polygon points="62,70 46,77 52,61" />
            <polygon points="20,51 28,37 36,51" />
          </g>
        </Mandatory>
      );

    case "ana-yol":
      return (
        <g>
          <rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
          <rect x="27" y="27" width="46" height="46" rx="2" transform="rotate(45 50 50)" fill={YELLOW} stroke={INK} strokeWidth="1.2" />
          <rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
        </g>
      );

    case "ana-yol-sonu":
      return (
        <g>
          <rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
          <rect x="27" y="27" width="46" height="46" rx="2" transform="rotate(45 50 50)" fill={YELLOW} stroke={INK} strokeWidth="1.2" />
          {/* Gerçek KGM B-2 standardı: 3 paralel siyah iptal şeridi */}
          <line x1="25" y1="68" x2="68" y2="25" stroke={INK} strokeWidth="3.2" />
          <line x1="29" y1="72" x2="72" y2="29" stroke={INK} strokeWidth="3.2" />
          <line x1="33" y1="76" x2="76" y2="33" stroke={INK} strokeWidth="3.2" />
          <rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill={`url(#${sheenId})`} style={{ pointerEvents: "none" }} />
        </g>
      );

    case "park-yeri":
      return (
        <Info sheenId={sheenId}>
          <text x="50" y="73" fontSize="60" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif">
            P
          </text>
        </Info>
      );

    case "hastane":
      return (
        <Info sheenId={sheenId}>
          <text x="50" y="73" fontSize="60" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="system-ui, -apple-system, sans-serif">
            H
          </text>
        </Info>
      );

    case "yaya-gecidi-bilgi":
      return (
        <Info sheenId={sheenId}>
          <polygon points="50,15 86,83 14,83" fill="#ffffff" strokeLinejoin="round" />
          <Pedestrian x={50} y={67} scale={1.06} />
          <g fill={INK}>
            <rect x="28" y="74.5" width="6.5" height="3.5" rx="0.6" />
            <rect x="37.5" y="74.5" width="6.5" height="3.5" rx="0.6" />
            <rect x="47" y="74.5" width="6.5" height="3.5" rx="0.6" />
            <rect x="56.5" y="74.5" width="6.5" height="3.5" rx="0.6" />
            <rect x="66" y="74.5" width="6.5" height="3.5" rx="0.6" />
          </g>
        </Info>
      );

    case "cikmaz-yol":
      return (
        <Info sheenId={sheenId}>
          <rect x="42" y="38" width="16" height="44" fill="#ffffff" />
          <rect x="26" y="22" width="48" height="15" rx="1.5" fill={RED} stroke="#ffffff" strokeWidth="1.5" />
        </Info>
      );

    case "tek-yonlu-yol":
      return (
        <Info sheenId={sheenId}>
          <path d="M50 83 V40" stroke="#ffffff" strokeWidth="12" />
          <polygon points="29,43 50,17 71,43" fill="#ffffff" />
        </Info>
      );

    case "ilk-yardim":
      return (
        <Info sheenId={sheenId}>
          <rect x="20" y="20" width="60" height="60" rx="5" fill="#ffffff" />
          <path d="M50 30 V70 M30 50 H70" stroke={RED} strokeWidth="13" />
        </Info>
      );
  }
}

const SIGN_META: Record<SignKey, { kind: Kind; title: string }> = {
  "tehlikeli-viraj-saga": { kind: "warning", title: "Sağa tehlikeli viraj" },
  "tehlikeli-viraj-sola": { kind: "warning", title: "Sola tehlikeli viraj" },
  "kaygan-yol": { kind: "warning", title: "Kaygan yol" },
  "yaya-gecidi-uyari": { kind: "warning", title: "Yaya geçidi" },
  "okul-gecidi": { kind: "warning", title: "Okul geçidi" },
  "yol-calismasi": { kind: "warning", title: "Yol çalışması" },
  "kontrolsuz-demiryolu": { kind: "warning", title: "Kontrolsüz demiryolu geçidi" },
  "kontrollu-demiryolu": { kind: "warning", title: "Kontrollü demiryolu geçidi" },
  "kontrolsuz-kavsak": { kind: "warning", title: "Kontrolsüz kavşak" },
  "isikli-isaret-cihazi": { kind: "warning", title: "Işıklı işaret cihazı" },
  "iki-yonlu-trafik": { kind: "warning", title: "İki yönlü trafik" },
  dikkat: { kind: "warning", title: "Dikkat" },
  "daralan-kaplama": { kind: "warning", title: "Her iki taraftan daralan kaplama" },
  "egimli-yol-inis": { kind: "warning", title: "Tehlikeli eğim (iniş)" },
  "yol-ver": { kind: "custom", title: "Yol ver" },
  dur: { kind: "custom", title: "Dur" },
  "girisi-olmayan-yol": { kind: "custom", title: "Girişi olmayan yol" },
  "tasit-trafigine-kapali": { kind: "round", title: "Taşıt trafiğine kapalı yol" },
  "park-yasak": { kind: "round", title: "Park etmek yasaktır" },
  "duraklama-ve-park-yasak": { kind: "round", title: "Duraklamak ve park etmek yasaktır" },
  "hiz-siniri-50": { kind: "round", title: "Azami hız sınırı 50 km/s" },
  "sola-donulmez": { kind: "round", title: "Sola dönülmez" },
  "saga-donulmez": { kind: "round", title: "Sağa dönülmez" },
  "u-donusu-yasak": { kind: "round", title: "U dönüşü yapılmaz" },
  "gecme-yasagi": { kind: "round", title: "Öndeki taşıtı geçmek yasaktır" },
  "korna-yasak": { kind: "round", title: "Korna çalmak yasaktır" },
  "mecburi-sag": { kind: "mandatory", title: "İleriden sağa mecburi yön" },
  "mecburi-ileri": { kind: "mandatory", title: "İleri mecburi yön" },
  "donel-kavsak": { kind: "mandatory", title: "Ada etrafında dönünüz" },
  "ana-yol": { kind: "custom", title: "Ana yol" },
  "ana-yol-sonu": { kind: "custom", title: "Ana yol sonu" },
  "park-yeri": { kind: "info", title: "Park yeri" },
  hastane: { kind: "info", title: "Hastane" },
  "yaya-gecidi-bilgi": { kind: "info", title: "Yaya geçidi" },
  "cikmaz-yol": { kind: "info", title: "Çıkmaz yol" },
  "tek-yonlu-yol": { kind: "info", title: "Tek yönlü yol" },
  "ilk-yardim": { kind: "info", title: "İlk yardım" },
};

export function signTitle(key: SignKey) {
  return SIGN_META[key]?.title ?? "Trafik işareti";
}

export function TrafficSign({
  name,
  size = 136,
  className,
  decorative = false,
}: {
  name: SignKey;
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [imgFailed, setImgFailed] = useState(false);
  const meta = SIGN_META[name];
  if (!meta) return null;

  const slug = EXAM_SIGN_SLUG[name];
  if (slug && !imgFailed) {
    return (
      <img
        src={signImageUrl(slug)}
        width={size}
        height={size}
        alt={decorative ? "" : "Trafik işareti görseli"}
        aria-hidden={decorative || undefined}
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
        className={`object-contain select-none ${className ?? ""}`}
        style={{ width: size, height: size, filter: "drop-shadow(0 10px 20px rgba(0,0,0,.42))" }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Trafik işareti görseli"}
      style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,.42))" }}
    >
      <SignDefs id={uid} />
      {renderSignBody(name, `${uid}-sheen`)}
    </svg>
  );
}
