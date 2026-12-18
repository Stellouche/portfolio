import type { ServiceId } from "@/data/services";

const background = "var(--outer)";
const panel = "var(--panel)";
const cream = "var(--ink)";

const diagrams = {
  web: <>
    <rect x="34" y="46" width="157" height="112" rx="8" fill={panel} />
    <path d="M34 65h157m-146-9h3m4 0h3m4 0h3" opacity=".58" />
    <path d="M48 77h127v43H48z" fill={background} opacity=".7" />
    <path d="M58 90h33m-33 8h23m-23 11h13" stroke={cream} opacity=".83" />
    <path d="m108 111 19-16 11 8 21-16 16 9v24h-67z" fill="var(--botanical-deep)" stroke="none" />
    <path d="M48 131h32v15H48zm42 0h32v15H90zm42 0h32v15h-32z" opacity=".55" />
    <rect className="service-art-accent" x="158" y="85" width="62" height="94" rx="9" />
    <path d="M178 93h21m-32 41h24m-24 7h15m-4 30h22" opacity=".72" />
    <path d="M168 103h42v22h-42z" fill={background} />
    <path d="m170 122 9-7 7 4 11-9 11 9v4h-38z" fill="var(--botanical-deep)" stroke="none" />
    <path d="M168 151h17v9h-17zm25 0h17v9h-17z" opacity=".58" />
  </>,
  design: <>
    <rect x="38" y="55" width="71" height="115" rx="6" fill={panel} opacity=".65" />
    <path d="M49 68h34m-34 7h18m-18 17h48v22H49zm0 32h19v26H49zm28 0h20v26H77z" opacity=".55" />
    <rect x="91" y="39" width="110" height="128" rx="7" fill={background} />
    <path d="M91 56h110m-100-8h8m7 0h4m-16 88h50m-50 9h30" opacity=".68" />
    <rect className="service-art-accent" x="104" y="70" width="83" height="51" rx="4" />
    <path d="M112 82h24m-24 8h16m22 18 11-22 13 22z" stroke={cream} opacity=".78" />
    <path d="M100 66h91v59h-91z" strokeDasharray="3 4" opacity=".7" />
    <path d="M97 63h6v6h-6zm91 59h6v6h-6z" fill={panel} />
    <path d="m174 108 11 23 3-9 10-2z" fill={cream} stroke={background} />
    <path d="M205 72h13v13h-13z" fill="var(--botanical-deep)" />
    <path d="M205 92h13v13h-13z" fill="var(--accent)" />
    <path d="M205 112h13v13h-13z" fill={cream} />
  </>,
  software: <>
    <rect x="35" y="51" width="175" height="110" rx="8" fill={panel} />
    <path d="M35 69h175m-130 1v91m-34-101h3m5 0h3m5 0h3" opacity=".65" />
    <path d="M44 79h27v13H44z" fill="var(--botanical-deep)" />
    <path d="M47 85h15m-15 17h16m-16 10h13m-13 10h15m-15 10h11" opacity=".74" />
    <path d="M91 81h43m-43 9h27" stroke={cream} opacity=".8" />
    <path d="M89 101h106v45H89zm0 11h106m-106 11h42m-42 11h42m-22-33v45" opacity=".53" />
    <rect className="service-art-accent" x="133" y="107" width="90" height="65" rx="7" />
    <path d="M144 119h30m-30 10h67m-67 9h67m-67 10h27" opacity=".67" />
    <path d="m192 157 4 4 9-10" stroke={cream} />
    <path d="M142 158h20" stroke={cream} opacity=".68" />
  </>,
  automation: <>
    <path d="M81 103h19m57 0h15V66h14m-14 37v38h14M49 123v25h54" strokeDasharray="3 4" opacity=".76" />
    <path d="M80 99h20m57 0h10V62h19m-19 37v38h19" />
    <rect x="34" y="81" width="47" height="36" rx="6" fill={panel} />
    <path d="M44 92h14m-14 7h27m-27 7h19" opacity=".66" />
    <rect className="service-art-accent" x="101" y="76" width="57" height="48" rx="7" />
    <path d="m117 100 8 8 15-17" stroke={cream} />
    <path d="M111 148h32m-32 8h24" opacity=".52" />
    <circle cx="172" cy="99" r="3" fill="var(--accent)" stroke="none" />
    <rect x="187" y="45" width="40" height="33" rx="6" fill={panel} />
    <path d="M197 54h20v14h-20zm0 0 10 8 10-8" opacity=".83" />
    <rect x="187" y="121" width="40" height="33" rx="6" fill={panel} />
    <path d="M197 144v-7m7 7v-14m7 14v-10m7 10v-16" opacity=".83" />
  </>,
  data: <>
    <rect x="43" y="44" width="166" height="121" rx="8" fill={panel} />
    <path d="M43 63h166m-155-9h22m70 0h52" opacity=".64" />
    <path d="M57 76h39v23H57zm51 0h38v23h-38zm50 0h38v23h-38z" fill={background} opacity=".78" />
    <path d="M64 83h12m-12 8h18m33-8h13m-13 8h19m30-8h11m-11 8h16" stroke={cream} opacity=".77" />
    <path d="M58 112h77m-77 16h77m-77 17h77" strokeDasharray="2 4" opacity=".42" />
    <path d="m59 144 15-12 14 4 15-14 15 3 16-14" />
    <circle cx="103" cy="122" r="2.5" fill={cream} stroke="none" />
    <rect className="service-art-accent" x="146" y="107" width="76" height="64" rx="7" />
    <circle cx="170" cy="137" r="13" opacity=".48" />
    <path d="M170 124a13 13 0 0 1 11 20" stroke={cream} strokeWidth="3" />
    <path d="M192 129h17m-17 8h14m-14 8h10" opacity=".78" />
  </>,
  maintenance: <>
    <rect x="38" y="50" width="169" height="111" rx="8" fill={panel} />
    <path d="M38 69h169m-158-9h3m6 0h3m6 0h3M67 70v91" opacity=".62" />
    <path d="M49 84h7m-7 12h7m-7 12h7m-7 12h7m-7 12h7m-7 12h7" opacity=".45" />
    <path d="M73 105h79v17H73z" fill="var(--botanical-deep)" stroke="none" />
    <path d="M79 84h29m-19 12h35m-35 17h37m-30 17h19m-36 13h40" opacity=".75" />
    <path d="M114 84h12m-33 29h23m5 17h12" stroke={cream} />
    <rect className="service-art-accent" x="142" y="94" width="78" height="77" rx="7" />
    <path d="M154 108h25m-25 43h53m-53-14h53m-53-13h53" opacity=".53" />
    <path d="m154 147 11-9 10 2 12-10 8 2 12-14m-9 0h9v9" stroke={cream} />
    <path d="M155 160h18m7 0h8" opacity=".73" />
  </>,
  training: <>
    <rect x="40" y="46" width="130" height="114" rx="8" fill={panel} />
    <path d="M40 66h130m-116-10h3m5 0h3m5 0h3" opacity=".62" />
    <path d="M55 84h17v18H55zm25 1h55m-55 8h35m-61 25h56m-56 10h47m-47 10h35" opacity=".72" />
    <rect className="service-art-accent" x="121" y="82" width="100" height="87" rx="8" />
    <path d="m137 116 34-15 34 15-34 15z" fill={background} stroke={cream} />
    <path d="M150 123v15q21 13 42 0v-15m13-7v21" stroke={cream} />
    <circle cx="205" cy="140" r="2" fill={cream} stroke="none" />
    <path d="M158 154h26" opacity=".6" />
  </>,
} satisfies Record<ServiceId, React.ReactNode>;

export default function ServiceIllustration({ id }: { id: ServiceId }) {
  return (
    <svg className="service-art" viewBox="0 0 260 210" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <g opacity=".28">
        <rect x="22" y="28" width="216" height="155" rx="15" strokeDasharray="2 6" />
        <path d="M32 175h22m151-140h22M22 104h7m202 0h7" />
      </g>
      {diagrams[id]}
    </svg>
  );
}
