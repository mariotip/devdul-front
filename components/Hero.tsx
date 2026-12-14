import { ScrambleText } from "./ScrambleText";

const modules = [
  { code: "01", name: "ERP", text: "Inventario, compras y finanzas" },
  { code: "02", name: "CRM", text: "Ventas y seguimiento de clientes" },
  { code: "03", name: "Apps", text: "Web y móvil, a la medida" },
  { code: "04", name: "✦ IA", text: "Asistentes y automatización", ai: true },
];

const bootLines: { text: string; status?: string; tone?: string }[] = [
  { text: "$ devdul init --empresa tu-negocio" },
  { text: "  módulo erp ........", status: "listo", tone: "text-signal" },
  { text: "  módulo crm ........", status: "listo", tone: "text-signal" },
  { text: "  app móvil .........", status: "lista", tone: "text-signal" },
  { text: "  ✦ copiloto ia .....", status: "aprendiendo", tone: "text-spark" },
];

/** Nodos del diagrama (viewBox 400 x 250). */
const nodes = [
  { id: "erp", label: "ERP", x: 62, y: 52 },
  { id: "crm", label: "CRM", x: 338, y: 52 },
  { id: "app", label: "APP", x: 62, y: 198 },
  { id: "datos", label: "DATOS", x: 338, y: 198 },
];
const core = { x: 200, y: 125 };

function edgePath(x: number, y: number) {
  const midX = (x + core.x) / 2;
  return `M${x} ${y} C${midX} ${y} ${midX} ${core.y} ${core.x} ${core.y}`;
}

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-void pb-20 pt-12 sm:pt-16 lg:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]" />
        <div className="absolute -right-24 -top-32 size-[620px] rounded-full bg-[conic-gradient(from_200deg,rgba(31,182,232,0.22),rgba(123,92,230,0.28),rgba(224,54,140,0.14),transparent_70%)] blur-[120px]" />
        <div className="grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
        {[
          "left-[8%] top-[18%]",
          "left-[46%] top-[8%]",
          "right-[6%] top-[62%]",
          "left-[30%] bottom-[14%]",
        ].map((position) => (
          <span key={position} className={`absolute font-mono text-xs text-white/20 ${position}`}>
            +
          </span>
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400 sm:text-xs">
            <span className="text-signal">{"//"}</span> 00 — DevDul OS
            <span className="mx-2 text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span className="size-1.5 rounded-full bg-signal shadow-[0_0_10px_#1fb6e8]" />
              en línea
            </span>
          </p>

          <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.6rem]">
            Sistemas que{" "}
            <ScrambleText text="piensan" className="text-brand-gradient" />
            <br />
            con tu negocio.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            Diseñamos y construimos ERP, CRM y apps a la medida, con inteligencia artificial integrada desde el
            primer día. Sin plantillas: cada módulo se hace para cómo opera tu empresa.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#cotizador"
              className="btn-chamfer group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-signal via-pulse to-spark p-px text-sm font-semibold text-white"
            >
              <span className="btn-chamfer inline-flex w-full items-center justify-center gap-3 bg-void-panel px-7 py-3.5 transition group-hover:bg-transparent">
                Cotiza tu proyecto
                <span className="font-mono text-signal transition group-hover:translate-x-1 group-hover:text-white">
                  →
                </span>
              </span>
            </a>
            <a
              href="#proyectos"
              className="group inline-flex items-center justify-center gap-2 font-mono text-sm text-slate-300 transition hover:text-white"
            >
              <span className="text-pulse">&gt;</span> ver proyectos
              <span className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
            {modules.map((module) => (
              <div key={module.code} className="border-b border-white/10 py-4 pr-4 sm:border-b-0">
                <dt className="font-mono text-[11px] text-slate-500">
                  {module.code}{" "}
                  <span className={module.ai ? "text-spark" : "text-signal"}>{module.name}</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-5 text-slate-400">{module.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="scan-in relative mx-auto w-full max-w-xl" aria-hidden="true">
          <div className="brackets border border-white/10 bg-void-panel/80 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-slate-500">
              <span>
                <span className="text-signal">devdul@os</span>:~
              </span>
              <span className="flex gap-3">
                <span className="text-white/70">[ consola ]</span>
                <span>[ red ]</span>
              </span>
            </div>

            <div className="space-y-1.5 px-4 py-4 font-mono text-[11.5px] leading-5 text-slate-300 sm:px-5 sm:text-xs">
              {bootLines.map((line, index) => (
                <p
                  key={line.text}
                  className="boot-line whitespace-pre"
                  style={{ "--i": index } as React.CSSProperties}
                >
                  {line.text} {line.status && <span className={line.tone}>{line.status}</span>}
                </p>
              ))}
              <p className="boot-line" style={{ "--i": bootLines.length } as React.CSSProperties}>
                <span className="text-pulse">$</span> <span className="caret inline-block h-3.5 w-2 translate-y-0.5 bg-signal" />
              </p>
            </div>

            <div className="border-t border-white/10 px-2 pb-3 pt-2 sm:px-4">
              <svg viewBox="0 0 400 250" className="h-auto w-full">
                <defs>
                  <linearGradient id="dd-flow" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#1fb6e8" />
                    <stop offset="55%" stopColor="#7b5ce6" />
                    <stop offset="100%" stopColor="#e0368c" />
                  </linearGradient>
                  <radialGradient id="dd-core" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor="#7b5ce6" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#7b5ce6" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {nodes.map((node) => (
                  <path
                    key={`base-${node.id}`}
                    d={edgePath(node.x, node.y)}
                    fill="none"
                    stroke="url(#dd-flow)"
                    strokeOpacity="0.3"
                    strokeWidth="1.2"
                  />
                ))}
                {nodes.map((node, index) => (
                  <path
                    key={`pulse-${node.id}`}
                    d={edgePath(node.x, node.y)}
                    pathLength={100}
                    fill="none"
                    stroke="url(#dd-flow)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="data-pulse"
                    style={{ "--d": `${index * 0.8}s` } as React.CSSProperties}
                  />
                ))}

                <circle cx={core.x} cy={core.y} r="70" fill="url(#dd-core)" />
                <circle
                  cx={core.x}
                  cy={core.y}
                  r="38"
                  fill="none"
                  stroke="url(#dd-flow)"
                  strokeWidth="1.5"
                  strokeDasharray="40 14 6 14"
                  className="spin-slow"
                />
                <circle cx={core.x} cy={core.y} r="28" fill="#0b0d1a" stroke="rgba(255,255,255,0.12)" />
                <path
                  d="M200 110 C201.5 120 205 123.5 215 125 C205 126.5 201.5 130 200 140 C198.5 130 195 126.5 185 125 C195 123.5 198.5 120 200 110 Z"
                  fill="url(#dd-flow)"
                  className="spark-pulse"
                />
                <text x={core.x} y={core.y + 56} textAnchor="middle" className="fill-slate-400 font-mono text-[10px]">
                  copiloto ia
                </text>

                {nodes.map((node) => (
                  <g key={node.id}>
                    <rect
                      x={node.x - 34}
                      y={node.y - 15}
                      width="68"
                      height="30"
                      fill="#0b0d1a"
                      stroke="rgba(31,182,232,0.45)"
                    />
                    <path
                      d={`M${node.x - 34} ${node.y - 9} V${node.y - 15} H${node.x - 28} M${node.x + 34} ${node.y + 9} V${node.y + 15} H${node.x + 28}`}
                      fill="none"
                      stroke="#1fb6e8"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="fill-slate-200 font-mono text-[11px] tracking-[0.12em]"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
