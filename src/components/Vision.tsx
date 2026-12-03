import type { CSSProperties } from "react";
import { Compass, Layers, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";
import { renderRich, useLang } from "../i18n";
import { useVisionMissionByType } from "../hooks/useVisionMission";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` } as CSSProperties);

const ICON_MAP: Record<string, typeof Compass> = {
  Compass,
  Layers,
  ShieldCheck,
  TrendingUp,
  Users,
};

export default function Vision() {
  const { lang } = useLang();
  const { data: visionData, loading: visionLoading } = useVisionMissionByType("vision", lang);
  const { data: missionData, loading: missionLoading } = useVisionMissionByType("mission", lang);
  const loading = visionLoading || missionLoading;

  if (loading) {
    return (
      <section
        id="visi-misi"
        className="py-20 lg:py-28 bg-charcoal-900 text-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-slate-700 w-1/3 mx-auto rounded" />
            <div className="h-8 bg-slate-700 w-1/2 mx-auto rounded" />
            <div className="h-32 bg-slate-800 rounded-2xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-40 bg-slate-800 rounded-2xl" />
              <div className="h-40 bg-slate-800 rounded-2xl" />
              <div className="h-40 bg-slate-800 rounded-2xl" />
              <div className="h-40 bg-slate-800 rounded-2xl" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const vision = visionData[0];

  return (
    <section
      id="visi-misi"
      className="py-20 lg:py-28 bg-charcoal-900 text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 hairline-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span
            data-reveal
            className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-400 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full mb-4"
          >
            {vision?.title || "Arah Strategis Perusahaan"}
          </span>
          <h2
            data-reveal
            style={delay(60)}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white"
          >
            Visi & Misi PT Sorong Energi Nusantara
          </h2>
        </div>

        {/* Vision banner */}
        {vision && (
          <div
            data-reveal
            style={delay(120)}
            className="rounded-3xl bg-gradient-to-r from-navy-900 via-charcoal-800 to-emerald-950/80 p-8 sm:p-12 border border-amber-500/30 shadow-2xl mb-14 relative overflow-hidden"
          >
            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-amber-500 via-amber-400 to-emerald-500" />
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div className="shrink-0">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-amber-500 text-charcoal-950 font-display font-extrabold text-sm uppercase tracking-wider">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                  <span>{vision.title}</span>
                </div>
              </div>
              <blockquote className="font-display font-bold text-xl sm:text-2xl lg:text-[26px] text-white leading-snug">
                {renderRich(vision.description, "vision")}
              </blockquote>
            </div>
          </div>
        )}

        {/* Missions */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-2xl text-white">Misi Kami</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missionData.map((m, i) => {
              const IconComponent = ICON_MAP[m.icon_name] || Layers;
              const amber = m.tone === "amber";
              return (
                <div
                  key={m.id}
                  data-reveal
                  style={delay(i * 90)}
                  className={`rounded-2xl bg-charcoal-800/80 border border-slate-700/80 p-7 flex items-start gap-5 transition-all ${
                    amber ? "hover:border-amber-500/50" : "hover:border-emerald-500/50"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border text-emerald-400 flex items-center justify-center shrink-0 font-display font-extrabold text-lg tabular-nums ${
                      amber
                        ? "bg-amber-500/20 border-amber-500/30 text-amber-400"
                        : "bg-emerald-600/20 border-emerald-500/30"
                    }`}
                  >
                    {String(m.order_num).padStart(2, "0")}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <IconComponent
                        className={`w-4 h-4 shrink-0 ${amber ? "text-emerald-400" : "text-amber-400"}`}
                        aria-hidden="true"
                      />
                      <h4 className="font-display font-bold text-lg text-white">{m.title}</h4>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {renderRich(m.description, `m${m.order_num}`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}