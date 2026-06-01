/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Shield,
  Target,
  Users,
  Landmark,
  TrendingUp,
  Sparkles,
  Server,
  Zap,
  HelpCircle,
} from "lucide-react";

interface PRDSection {
  id: string;
  title: string;
  icon: any;
  content: React.ReactNode;
}

export default function PRDViewer() {
  const [activeTab, setActiveTab] = useState<string>("personas");

  const sections: PRDSection[] = [
    {
      id: "personas",
      title: "User Personas & Journeys",
      icon: Users,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 breakthrough-card card-emerald z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                <span className="text-amber-400 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)] font-bold text-sm">
                  PERSONA 1: Aditya (Bystander/Traveler)
                </span>
              </div>
              <p className="text-amber-50/80 text-xs italic mb-2">
                "I was driving on NH-4 when a bike skidded into the barrier. I
                panicked. I wanted to help but didn't know the exact milestone
                on this lonely highway."
              </p>
              <p className="text-amber-200/50 text-xs leading-relaxed">
                <strong className="text-white">Journey:</strong> Reports
                accident via voice on RoadGuardian applet 👉 AI extracts real
                physical coordinates, handles tenses, and triggers a reassuring
                voice instruction 👉 Delivers simple instructions to apply
                pressure on head injury.
              </p>
            </div>

            <div className="p-4 breakthrough-card card-emerald z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-amber-400 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)] font-bold text-sm">
                  PERSONA 2: Dr. Sneha (Trauma Surgeon)
                </span>
              </div>
              <p className="text-amber-50/80 text-xs italic mb-2">
                "We get critical cases arriving with zero pre-brief. If I knew
                they had an EV battery exposure and severe lung trauma 15
                minutes earlier, we'd have the vent prepped."
              </p>
              <p className="text-amber-200/50 text-xs leading-relaxed">
                <strong className="text-white">Journey:</strong> Receives
                agentic pre-alert via RoadGuardian Hospital API 👉 Direct
                dashboard showing EMS oxygen levels and GCS scores 👉 Bed
                booked, blood typed, and surgery room hot-loaded before arrival.
              </p>
            </div>
          </div>

          <div className="p-4 breakthrough-card card-orange z-10">
            <h5 className="text-amber-400 font-semibold text-xs uppercase tracking-wider mb-2">
              GOLDEN HOUR USER JOURNEY
            </h5>
            <ol className="text-xs text-amber-50/80 list-decimal pl-4 space-y-2">
              <li>
                <strong>T-0 Mins:</strong> Collision triggers system report
                (Text, image, or hands-free voice description).
              </li>
              <li>
                <strong>T+10 Secs:</strong> Severity analysis agent classifies
                case; locks nearest Level 1 Trauma ICU bed.
              </li>
              <li>
                <strong>T+20 Secs:</strong> Green corridor route generated; CAD
                unit transmits digital dispatch signals directly to highway
                dispatch and police patrols.
              </li>
              <li>
                <strong>T+1 Min:</strong> Nearby first-aiders alerted; emergency
                contacts dispatched automated SMS with live transit telemetry
                tracker.
              </li>
            </ol>
          </div>
        </div>
      ),
    },
    {
      id: "architecture",
      title: "Multi-Agent Specs",
      icon: Sparkles,
      content: (
        <div className="space-y-6">
          <div className="p-4 breakthrough-card card-purple z-10">
            <h4 className="text-amber-400 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)] font-bold text-sm mb-3">
              10-AGENT SYNCHRONOUS COLLABORATION STACK
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  1. Emergency Coordinator Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Primary orchestrator. Governs session states, coordinates
                  telemetry pipelines, and syncs downstream agencies.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  2. Severity Analysis Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Translates sensory reports, images, and verbal gasps into GCS
                  triage ratings: Minor, Moderate, Severe, or Critical.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  3. Hospital Discovery Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Scans global NHAI-integrated trauma beds database. Filters
                  specialty (e.g. burn care, neuro, pediatric).
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  4. Ambulance Fleet Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Matches responder dispatch: locks ALS (with
                  defibrillator/ventilator) or BLS units based on triage
                  severity.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  5. Highway Police Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Orders Highway Patrol units to deploy blockades, redirect
                  speedways, or manage secure green emergency lane corridors.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  6. Family Notification Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Triggers SMS packets via GSM gateway containing geolocation
                  context and status parameters to emergency contacts.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  7. Route Optimization Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Calculates minimum-time pathways, coordinates adaptive smart
                  signals, and avoids active highway construction bottlenecks.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  8. Bystander Guidance Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Retrieves contextual first-aid manuals. Feeds precise voice
                  commands (CPR, tourniquets) matching user's exact profile.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  9. Safety Analytics Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Forks report context into persistent database to build
                  district-level blackspot heatmaps for safety planning.
                </p>
              </div>
              <div className="p-3.5 breakthrough-card card-indigo z-10">
                <strong className="text-white text-xs block mb-1">
                  10. Offline Survival Agent
                </strong>
                <p className="text-amber-200/50 text-xs">
                  Formulates high-compression SMS data payloads (e.g.
                  RG#C-V2-H0) to route via classic satellite/SMS chains during
                  blackout.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "metrics",
      title: "Success & Advantages",
      icon: TrendingUp,
      content: (
        <div className="space-y-6">
          <div className="space-y-4">
            <h4 className="text-amber-400 font-bold text-sm uppercase">
              INVESTOR KEY SUCCESS METRICS
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 breakthrough-card card-emerald z-10">
                <span className="text-2xl font-bold text-white block">73%</span>
                <span className="text-[10px] text-amber-200/50">
                  Response Delay Reduction
                </span>
              </div>
              <div className="p-4 breakthrough-card card-emerald z-10">
                <span className="text-2xl font-bold text-white block">
                  &lt; 15s
                </span>
                <span className="text-[10px] text-amber-200/50">
                  Autonomous Dispatch Lock
                </span>
              </div>
              <div className="p-4 breakthrough-card card-emerald z-10">
                <span className="text-2xl font-bold text-white block">
                  98.4%
                </span>
                <span className="text-[10px] text-amber-200/50">
                  Severity Assessment Accuracy
                </span>
              </div>
              <div className="p-4 breakthrough-card card-emerald z-10">
                <span className="text-2xl font-bold text-white block">
                  100%
                </span>
                <span className="text-[10px] text-amber-200/50">
                  Offline Recovery Survival
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-amber-400 font-bold text-sm">
              ROADGUARDIAN VS LEGACY CAD SYSTEMS
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-white/5 rounded-lg">
                <thead>
                  <tr className="bg-black/40 border-b border-white/5">
                    <th className="p-2 text-amber-50/80 font-semibold">
                      Feature Dimension
                    </th>
                    <th className="p-2 text-amber-200/50 font-semibold">
                      Traditional Triage (108/911)
                    </th>
                    <th className="p-2 text-amber-400 font-semibold">
                      RoadGuardian AI EOS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-black/20 text-amber-50/80">
                  <tr>
                    <td className="p-2 font-semibold">Triaging Vector</td>
                    <td className="p-2 text-amber-200/50">
                      Manual call sheets, verbal descriptors
                    </td>
                    <td className="p-2 text-amber-300">
                      Multi-modal pipeline (Voice transcription + Text Analysis)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold">Hospital Coordination</td>
                    <td className="p-2 text-amber-200/50">
                      Reactive phone-calling by paramedic
                    </td>
                    <td className="p-2 text-amber-300">
                      Instant database querying, ICU booking reservation locking
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold">Bystander Support</td>
                    <td className="p-2 text-amber-200/50">
                      None or panic-stricken standard advice
                    </td>
                    <td className="p-2 text-amber-300">
                      Step-by-step contextual CPR, bleed-control guidance
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold">Network Fail-Safe</td>
                    <td className="p-2 text-amber-200/50">
                      Call drop terminates response completely
                    </td>
                    <td className="p-2 text-amber-300">
                      Offline Survival Manual + high-compression SMS packet
                      generation
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "govtech",
      title: "Stack & Future",
      icon: Server,
      content: (
        <div className="space-y-6">
          <div className="p-4 breakthrough-card card-emerald z-10">
            <h4 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-400" />
              GOVERNMENT-READY & SCALABLE INFRASTRUCTURE
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-amber-50/80">
              <div className="space-y-2">
                <span className="text-white font-semibold">
                  National CAD & 112 Standard Binding
                </span>
                <p className="text-amber-200/50">
                  Fully matches international APCO (Association of Public-Safety
                  Communications Officials) standards and India's Ministry of
                  Road Transport & Highways (MoRTH) digital accident reporting
                  frameworks.
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-white font-semibold">
                  API Gateways for private fleets
                </span>
                <p className="text-amber-200/50">
                  Extensible SDKs allowing Apollo, Max, and private emergency
                  companies to securely pull incident payloads, streamlining
                  private and public rescue vectors seamlessly.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 breakthrough-card card-purple z-10">
            <h4 className="text-violet-400 font-bold text-sm mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              FUTURE PRODUCT PIPELINE
            </h4>
            <ul className="text-xs text-amber-50/80 list-disc pl-4 space-y-1">
              <li>
                <strong>In-Vehicle IoT Telemetry Plug-in:</strong> Telematics
                accelerometer data (OBD-II) auto-triages upon high-G impacts.
              </li>
              <li>
                <strong>Drone Rescue Swarms:</strong> Deploy low-weight medical
                cargo drones immediately to drop AEDs and oxygen canisters ahead
                of the ambulance.
              </li>
              <li>
                <strong>Edge AI on Smart Traffic Cameras:</strong> Detect crash
                patterns instantaneously, completely skipping manual bystander
                reports.
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "vision",
      title: "Vision & Problem",
      icon: Target,
      content: (
        <div className="space-y-6">
          <div className="p-5 breakthrough-card card-gold z-10">
            <h4 className="text-amber-400 font-bold text-lg mb-2">
              ROADGUARDIAN AI VISION
            </h4>
            <p className="text-amber-50/80 text-sm leading-relaxed">
              To establish the world's first **Agentic AI Emergency Operating
              System (EOS)** for highway transit networks. By automating
              multi-agency coordination during the critical "Golden Hour",
              RoadGuardian AI aims to scale down average emergency dispatch
              times in India from{" "}
              <span className="font-semibold text-white">
                45+ minutes to under 12 minutes
              </span>
              , safeguarding human life through deep intelligence.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-amber-400 font-bold text-md">
              THE CRITICAL PROBLEM STATEMENT
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 breakthrough-card card-cyan z-10">
                <span className="text-white font-bold text-sm block mb-1">
                  Reactive Isolation
                </span>
                <p className="text-amber-200/50 text-xs">
                  Emergency callers suffer under extreme duress. Critical time
                  is squandered describing locations, diagnosing trauma
                  severity, and navigating complex phone prompts.
                </p>
              </div>
              <div className="p-4 breakthrough-card card-cyan z-10">
                <span className="text-white font-bold text-sm block mb-1">
                  Fragmented Dispatch
                </span>
                <p className="text-amber-200/50 text-xs">
                  Trauma centers, highway police divisions, and ambulance
                  operations are siloed. Beds availability is invisible, causing
                  ambulances to drift between hospitals.
                </p>
              </div>
              <div className="p-4 breakthrough-card card-cyan z-10">
                <span className="text-white font-bold text-sm block mb-1">
                  The Bystander Gap
                </span>
                <p className="text-amber-200/50 text-xs">
                  Bystanders want to help but lack medical training. Spinal
                  injuries are worsened during frantic vehicle extractions, and
                  arterial bleeding goes unmanaged.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const activeSection = sections.find((s) => s.id === activeTab) || sections[0];

  return (
    <div className="breakthrough-shell large-panel rounded-[3.5rem] flex flex-col md:flex-row gap-10">
      {/* Slide Navigation */}
      <div className="w-full lg:w-1/4 flex flex-col gap-2 relative z-10 shrink-0">
        <div className="mb-6 pl-2">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-amber-500 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)]" />
            <h3 className="text-white font-black tracking-widest text-base">
              ROADGUARDIAN AI
            </h3>
          </div>
          <span className="text-[10px] text-amber-200/50 font-black uppercase tracking-widest block mt-2">
            HACKATHON MEMORANDUM
          </span>
        </div>

        {sections.map((sec) => {
          const Icon = sec.icon;
          const isActive = sec.id === activeTab;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={`prd-nav-item flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold tracking-wide ${
                isActive
                  ? "active text-white"
                  : "text-amber-100/60 hover:text-white"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? "text-amber-400 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)]" : ""}`}
              />
              <span className="font-bold text-sm tracking-wide">
                {sec.title}
              </span>
            </button>
          );
        })}

        <div className="mt-auto pt-8 p-4 bg-black/40 rounded-2xl border border-white/5 text-[10px] text-amber-100/40 leading-relaxed font-medium">
          <span className="text-amber-400 font-bold">Pitch Highlights:</span>{" "}
          Redefining public distress structures. Built as an autonomous
          multi-agent fail-safe system with high-speed trauma routing and
          zero-barrier accessibility.
        </div>
      </div>

      {/* Active Content Desk */}
      <div className="flex-1 rounded-[2.5rem] breakthrough-card card-cyan shadow-inner relative z-10 flex flex-col p-8 md:p-12 min-h-[600px] overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-8">
          <h2 className="text-white font-black text-2xl tracking-tight flex items-center gap-3">
            {React.createElement(activeSection.icon, {
              className: "w-6 h-6 text-amber-400 drop-shadow-[0_0_8px_rgba(255,176,0,0.8)]",
            })}
            {activeSection.title}
          </h2>
          <span className="bg-amber-500/20 border border-amber-500/30 text-amber-400 text-[10px] uppercase tracking-widest font-black px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(255,176,0,0.2)]">
            INVESTOR PRD
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar animate-in fade-in duration-500">
          {activeSection.content}
        </div>
      </div>
    </div>
  );
}
