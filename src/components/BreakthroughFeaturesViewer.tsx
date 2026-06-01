/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Sparkles,
  Trophy,
  Target,
  Zap,
  Activity,
  Shield,
  Navigation,
  Brain,
  Video,
  FileCheck,
  Map,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    id: 1,
    title: "AI Golden Hour Optimizer",
    desc: "Predictive deployment model staging ambulances near dynamic risk-zones based on time, weather, and historical telemetry.",
    impl: "PostGIS clustering + Prophet time-series forecasting.",
    impact: 9.5,
    icon: Target,
    color: "emerald",
  },
  {
    id: 2,
    title: "Zero-Click Acoustic Crash Detection",
    desc: "Background edge-ML model detects acoustic signatures of tire screeches and impact to auto-trigger SOS.",
    impl: "TensorFlow Lite audio classification on edge device.",
    impact: 9.8,
    icon: Zap,
    color: "amber",
  },
  {
    id: 3,
    title: "Hyper-Compressed Offline SOS",
    desc: "Compresses GPS and severity into a 160-char base64 SMS string when 4G/5G drops on rural highways.",
    impl: "LZMA compression string via sms:// URI gateway.",
    impact: 10.0,
    icon: Activity,
    color: "rose",
  },
  {
    id: 4,
    title: "Smart Bystander Coach (Localised)",
    desc: "Real-time voice-guided first-aid dynamically translated into regional languages based on device locale.",
    impl: "Gemini Live API + Text-to-Speech (TTS) sync.",
    impact: 9.0,
    icon: Brain,
    color: "blue",
  },
  {
    id: 5,
    title: "Gemini Vision Structural Triage",
    desc: "Estimates passenger trauma based on chassis deformation and cabin intrusion from bystander photos.",
    impl: "Gemini 1.5 Pro Vision API structural heuristics.",
    impact: 9.5,
    icon: Video,
    color: "indigo",
  },
  {
    id: 6,
    title: "Code-Switched Audio Triage",
    desc: "NLP agent parses Hinglish/Tanglish mixed language reports into standard CAD medical codes.",
    impl: "Whisper ASR + Gemini Entity Extraction.",
    impact: 9.2,
    icon: Shield,
    color: "teal",
  },
  {
    id: 7,
    title: "V2X Green Corridor Pathfinder",
    desc: "Integrates with Smart City systems to route ambulances through synchronized green lights.",
    impl: "OpenStreetMap (OSM) routing with active traffic constraints.",
    impact: 8.8,
    icon: Navigation,
    color: "emerald",
  },
  {
    id: 8,
    title: "Live Trauma Bed Handshake",
    desc: "Programmatically reserves a trauma bed via API before the ambulance arrives to prevent rejections.",
    impl: "FastAPI WebHook handshakes with Hospital EMRs.",
    impact: 9.6,
    icon: Activity,
    color: "amber",
  },
  {
    id: 9,
    title: "Mass Casualty Load Balancer",
    desc: "Automatically distributes victims across multiple hospitals during major accidents to prevent ER collapse.",
    impl: "Graph-based capacity distribution algorithms.",
    impact: 9.9,
    icon: Users,
    color: "rose",
  },
  {
    id: 10,
    title: "Automated ICE Liaison",
    desc: "Secure 'In Case of Emergency' agent automatically messages family contacts with hospital destination.",
    impl: "Twilio/WhatsApp Business API on dispatch confirmation.",
    impact: 8.5,
    icon: Target,
    color: "blue",
  },
  {
    id: 11,
    title: "Drone-First E-Kit Delivery",
    desc: "Dispatches medical drones with AEDs/Tourniquets while the physical ambulance navigates traffic.",
    impl: "API integration with drone logistics platforms.",
    impact: 9.2,
    icon: Zap,
    color: "indigo",
  },
  {
    id: 12,
    title: "EV Rescue Schematic Overlay",
    desc: "Provides rescue teams with AR schematics highlighting high-voltage lines for safe passenger extraction.",
    impl: "VAHAN API integration + static schematic databases.",
    impact: 9.7,
    icon: Map,
    color: "teal",
  },
  {
    id: 13,
    title: "Hyper-Local Blood Bank Pinger",
    desc: "Alerts nearest blood banks to prep universal O-Negative based on incoming trauma severity.",
    impl: "Geospatial radius queries against blood bank coordinates.",
    impact: 8.9,
    icon: Activity,
    color: "rose",
  },
  {
    id: 14,
    title: "Immutable Legal Ledger",
    desc: "Cryptographically signs SOS and dispatch timestamps for tamper-proof police and insurance records.",
    impl: "SHA-256 hash chaining of incident state transitions.",
    impact: 8.7,
    icon: FileCheck,
    color: "emerald",
  },
  {
    id: 15,
    title: "Good Samaritan Digital Incentive",
    desc: "Gamifies bravery by issuing verified certificates via DigiLocker, protecting against legal harassment.",
    impl: "DigiLocker Mock APIs + Good Samaritan Law compliance.",
    impact: 9.4,
    icon: Trophy,
    color: "amber",
  },
  {
    id: 16,
    title: "Dashcam Traffic Analyzer",
    desc: "Adjusts hospital ETAs dynamically by analyzing incoming ambulance dashcam feeds for visual density.",
    impl: "Simulated edge-video frame analysis.",
    impact: 9.0,
    icon: Video,
    color: "blue",
  },
  {
    id: 17,
    title: "Predictive Black-Spot Heatmap",
    desc: "Dynamic heatmap that highlights sections becoming black-spots under specific conditions (e.g., rain).",
    impl: "Multi-variate spatial rendering on Mapbox/Leaflet.",
    impact: 9.3,
    icon: Map,
    color: "indigo",
  },
  {
    id: 18,
    title: "Zero-Latency WebSocket Mesh",
    desc: "Ensures bystander, ambulance, and receiving ER share sub-100ms synchronized grid state.",
    impl: "Redis Pub/Sub backplane with FastAPI WebSockets.",
    impact: 8.8,
    icon: Zap,
    color: "teal",
  },
  {
    id: 19,
    title: "Driver Drowsiness Pre-Alert",
    desc: "Flags highway sectors if commercial fleet telematics detect high levels of driver drowsiness nearby.",
    impl: "Ingestion webhooks from third-party telematics.",
    impact: 9.1,
    icon: Shield,
    color: "amber",
  },
  {
    id: 20,
    title: "NLP Post-Crash Storyteller",
    desc: "Generates human-readable weekly newsletters summarizing grid performance and lives saved.",
    impl: "Gemini text generation over PostgreSQL aggregates.",
    impact: 8.5,
    icon: Brain,
    color: "emerald",
  },
];

const COLOR_CYCLE = [
  "card-rose text-rose-400",
  "card-purple text-purple-400",
  "card-gold text-amber-400",
  "card-emerald text-emerald-400",
  "card-orange text-orange-400",
  "card-cyan text-cyan-400",
  "card-royal text-indigo-400",
  "card-rosegold text-pink-400",
  "card-mint text-emerald-300",
  "card-indigo text-indigo-500",
];

export default function BreakthroughFeaturesViewer() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const getImpactColor = (score: number) => {
    if (score >= 9.8) return "text-rose-400";
    if (score >= 9.5) return "text-amber-400";
    if (score >= 9.0) return "text-emerald-400";
    return "text-cyan-400";
  };

  return (
    <div className="breakthrough-shell rounded-[2.5rem] relative min-h-[85vh] flex flex-col">
      <div className="pt-10 px-10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 shrink-0">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-4 tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <Trophy className="w-8 h-8 text-amber-400 drop-shadow-[0_0_15px_rgba(255,190,0,0.6)]" />
            Breakthrough Innovations
          </h2>
          <p className="text-sm text-white/50 font-medium tracking-wide mt-3 text-shadow-sm">
            20 Disrptive Technical Features Designed for the Golden Hour
            Challenge.
          </p>
        </div>
        <div className="impact-badge flex items-center gap-3 px-5 py-3 rounded-full relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] animate-[shimmer_2.5s_infinite]"></div>
          <Sparkles className="w-4 h-4 text-amber-400 drop-shadow-[0_0_8px_rgba(255,190,0,0.8)]" />
          <span className="text-xs font-black font-mono text-white tracking-widest uppercase relative z-10">
            JUDGE_IMPACT_SORTED
          </span>
        </div>
      </div>

      <div className="px-10 pb-10 flex-1 overflow-y-auto custom-scrollbar relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {FEATURES.sort((a, b) => b.impact - a.impact).map((feature, idx) => {
            const Icon = feature.icon;
            const cycleClass = COLOR_CYCLE[idx % 10];
            const isHovered = hoveredId === feature.id;

            return (
              <div
                key={feature.id}
                onMouseEnter={() => setHoveredId(feature.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`breakthrough-card p-7 ${cycleClass.split(' ')[0]} ${isHovered ? 'z-20' : 'z-10'}`}
              >
                <div className="absolute top-5 right-5 flex flex-col items-end z-10">
                  <span
                    className={`text-xl font-black font-mono leading-none drop-shadow-md ${getImpactColor(feature.impact)}`}
                  >
                    {feature.impact.toFixed(1)}
                  </span>
                  <span className="text-[9px] uppercase font-bold text-white/30 tracking-widest mt-1.5">
                    Impact Score
                  </span>
                </div>

                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-white/5 border border-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] relative z-10`}
                >
                  <Icon className={`w-6 h-6 feature-icon ${cycleClass.split(' ')[1]}`} />
                </div>

                <h3 className="text-white font-bold text-lg mb-3 pr-12 leading-snug relative z-10">
                  <span className="text-white/20 mr-2 text-xs font-mono font-black">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  {feature.title}
                </h3>

                <p className="text-sm text-white/60 leading-relaxed mb-6 font-medium relative z-10">
                  {feature.desc}
                </p>

                <div className="pt-5 border-t border-white/5 relative z-10">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block mb-2">
                    Implementation Ref
                  </span>
                  <p className="text-xs font-mono text-white/70 px-3 py-2 bg-black/40 rounded-lg border border-white/5 overflow-hidden text-ellipsis whitespace-nowrap shadow-inner">
                    {feature.impl}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
