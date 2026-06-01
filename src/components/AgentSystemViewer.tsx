/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Bot,
  BrainCircuit,
  Building2,
  Ambulance,
  ShieldAlert,
  Network,
  Cpu,
  UserCheck,
  Navigation,
  Activity,
  TrendingUp,
  WifiOff,
  ArrowRight,
  Sparkles,
  Terminal,
  Layers,
  Zap,
  HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Incident } from "../types";

interface AgentLiveDetail {
  id: number;
  name: string;
  role: string;
  status: string;
  currentDecision: string;
  confidenceScore: string;
  reasoningSummary: string;
  latestAction: string;
  recommendedAction: string;
  timeUpdated: string;
  glowColor: string;
  icon: any;
  colorClass: string;
  textColor: string;
}

export default function AgentSystemViewer({ 
  currentLang = "en", 
  activeIncident 
}: { 
  currentLang?: string; 
  activeIncident?: Incident | null;
}) {
  const [activeView, setActiveView] = useState<'topology' | 'manifesto'>('topology');
  const [selectedAgentId, setSelectedAgentId] = useState<number>(1);
  const [selectedTopologyAgentId, setSelectedTopologyAgentId] = useState<number | null>(null);
  const [topologyDrawerTab, setTopologyDrawerTab] = useState<'prompt' | 'actions' | 'telemetry'>('prompt');

  const getAgentLiveDetail = (agentId: number, incident: Incident | null | undefined): AgentLiveDetail => {
    const address = incident?.location?.address || "Paranur Toll Gate zone, NH 45 GST Road, Tamil Nadu";
    const severity = incident?.severity || "Severe";
    const victimCount = incident?.victimCount || incident?.victimsCount || 2;
    const classification = incident?.incidentType || "Car Highway Collision";
    const confidence = incident?.confidence || "94%";
    const hospitalName = incident?.traumaCenter?.name || incident?.nearestHospital || "Sri Ramachandra Hospital (Level 1 Trauma Care)";
    const hospitalDist = incident?.traumaCenter?.distance || "3.2 km";
    const bedsAvailable = incident?.traumaCenter?.bedsAvailable !== undefined ? incident.traumaCenter.bedsAvailable : 14;
    const ambulanceId = incident?.ambulance?.id || "AMB-108-04";
    const ambulanceEta = incident?.ambulance?.eta || incident?.ambulanceETA || "4 mins";
    const policeStation = incident?.policeUnit?.stationName || incident?.nearestPoliceUnit || "E-4 Maduravoyal Traffic Police Station";
    const policeEta = incident?.policeUnit?.eta || "5 mins";

    switch (agentId) {
      case 1:
        return {
          id: 1,
          name: "Emergency Coordinator Agent",
          role: "The Orchestrator",
          status: "Orchestration Running Successfully",
          currentDecision: `Initiated primary trauma response workflow to address ${classification} near ${address.split(',')[0]}.`,
          confidenceScore: `${confidence}`,
          reasoningSummary: `Synthesized multiple unstructured reporting vectors. Triggered Severity Assessment, then executed parallel task allocation to Hospital Discovery, Field Ambulance dispatch, and Highway Patrol. Execution speed benchmarked at 740ms.`,
          latestAction: `Dispatched ambulance ${ambulanceId} and locked Green Corridor routing to ${hospitalName}.`,
          recommendedAction: `Await real-time CAD terminal telemetry checkin and confirm secondary ICE notification triggers.`,
          timeUpdated: "Just Now",
          glowColor: "rgba(168,85,247,0.45)",
          icon: Bot,
          colorClass: "from-purple-500/20 to-indigo-500/5 border-purple-500/35 text-purple-400 bg-purple-950/20",
          textColor: "text-purple-400",
        };
      case 2:
        return {
          id: 2,
          name: "Severity Assessment Agent",
          role: "The Clinician",
          status: "Triage Assessment Confirmed",
          currentDecision: `Derived Emergency Severity Index: ${severity.toUpperCase()} with estimated ${victimCount} casualties.`,
          confidenceScore: `${confidence}`,
          reasoningSummary: `Classified primary trauma index at 8.4/10 based on keywords: 'smoke from engine', 'highway speeds', and 'trapped driver'. Heavy structural cabin deformation confirmed.`,
          latestAction: `Submitted structured Triage JSON load including primary suspected collar/cervical spine injuries to Coordinator.`,
          recommendedAction: `Broadcast immediate non-movement spinal stabilization directives to nearby Good Samaritans.`,
          timeUpdated: "2 mins ago",
          glowColor: "rgba(244,63,94,0.45)",
          icon: BrainCircuit,
          colorClass: "from-rose-500/20 to-pink-500/5 border-rose-500/35 text-rose-400 bg-rose-950/20",
          textColor: "text-rose-400",
        };
      case 3:
        return {
          id: 3,
          name: "Hospital Discovery Agent",
          role: "The Bed Finder",
          status: "Destination Secured & Pre-alerted",
          currentDecision: `Assigned incident route to ${hospitalName} (${hospitalDist} away).`,
          confidenceScore: "98%",
          reasoningSummary: `Spatial search around GPS point identified ${hospitalName} as the closest Level 1 Trauma Center containing ${bedsAvailable} unoccupied critical-care surgical beds.`,
          latestAction: `Secured electronic surgical reservation. Transmitted trauma profile to intake ER desk.`,
          recommendedAction: `Instruct paramedic team to establish continuous real-time telemetry link for surgical preparation.`,
          timeUpdated: "Just Now",
          glowColor: "rgba(59,130,246,0.45)",
          icon: Building2,
          colorClass: "from-blue-500/20 to-sky-500/5 border-blue-500/35 text-blue-400 bg-blue-950/20",
          textColor: "text-blue-400",
        };
      case 4:
        return {
          id: 4,
          name: "Ambulance Agent",
          role: "The Fleet Manager",
          status: "Unit Dispatched (Emergency Blue Lights)",
          currentDecision: `Mobilized Advanced Life Support (ALS) Unit ${ambulanceId} with ETA: ${ambulanceEta}.`,
          confidenceScore: "95%",
          reasoningSummary: `Identified closest active paramedic vehicle to merge point. Dispatched unit equipped with heavy trauma tools for spinal stabilization and airway control.`,
          latestAction: `CAD terminal alert acknowledged by pilot. Auto-locked custom green-corridor route on cockpit HUD.`,
          recommendedAction: `Prepare field team for rapid-sequence intubation if oxygen saturation drops below margins.`,
          timeUpdated: "1 min ago",
          glowColor: "rgba(245,158,11,0.45)",
          icon: Ambulance,
          colorClass: "from-amber-500/20 to-yellow-500/5 border-amber-500/35 text-amber-400 bg-amber-955/20",
          textColor: "text-amber-400",
        };
      case 5:
        return {
          id: 5,
          name: "Highway Police Agent",
          role: "The Law Enforcer",
          status: "Patrol Dispatched",
          currentDecision: `Patrol Unit mobilized toward scene. Target response ETA: ${policeEta}.`,
          confidenceScore: "92%",
          reasoningSummary: `Determined jurisdiction boundary belongs to regional highway precinct. Commanded lane blockage and safety cone configuration to prevent back-end piling.`,
          latestAction: `Activated overhead dynamic digital signs (VMS) warning travelers of upcoming speed restriction limits.`,
          recommendedAction: `Establish secure circular buffer zone of 100 meters protecting active paramedics on scene.`,
          timeUpdated: "Just Now",
          glowColor: "rgba(99,102,241,0.45)",
          icon: ShieldAlert,
          colorClass: "from-indigo-500/20 to-violet-500/5 border-indigo-500/35 text-indigo-400 bg-indigo-950/20",
          textColor: "text-indigo-400",
        };
      default:
        return {
          id: 1,
          name: "Emergency Coordinator Agent",
          role: "The Orchestrator",
          status: "Active",
          currentDecision: "Processing Stream Data Payload",
          confidenceScore: "95%",
          reasoningSummary: "None",
          latestAction: "None",
          recommendedAction: "None",
          timeUpdated: "Just Now",
          glowColor: "blue",
          icon: Bot,
          colorClass: "from-blue-500/20 to-sky-500/5 border-blue-500/35 text-blue-400 bg-blue-950/20",
          textColor: "text-blue-400",
        };
    }
  };

  // High-fidelity definition of the 10 specialized emergency networks from AGENTS.md
  const AGENTS_LIST = [
    {
      id: 1,
      name: "Emergency Coordinator Agent",
      role: "The Orchestrator",
      icon: Bot,
      colorName: "Purple",
      colorClass: "from-purple-500/20 to-indigo-500/5 border-purple-500/35 text-purple-400 bg-purple-950/20",
      glowColor: "rgba(168,85,247,0.35)",
      pulseClass: "bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]",
      responsibilities: "Acts as the central router and state machine. Validates inputs, triggers specialized agents concurrently, aggregates their outputs, and publishes the final dispatch mandate.",
      inputs: ["Raw unstructured reporter strings", "Offline encrypted SMS Hashes (RG_SOS#)"],
      outputs: ["Verified Actionable IncidentPayload", "CAD dispatch commands to vehicle streams"],
      tools: ["trigger_agent()", "broadcast_websocket_event()", "escalate_to_human()"],
      prompt: "You are the Chief Coordinator. A high-stress incident has been reported. Parse the raw input, request a Severity Assessment, and upon receiving it, immediately trigger Hospital, Ambulance, and Police agents concurrently. Do not delay."
    },
    {
      id: 2,
      name: "Severity Assessment Agent",
      role: "The Clinician",
      icon: BrainCircuit,
      colorName: "Rose",
      colorClass: "from-rose-500/20 to-pink-500/5 border-rose-500/35 text-rose-400 bg-rose-950/20",
      glowColor: "rgba(244,63,94,0.35)",
      pulseClass: "bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.8)]",
      responsibilities: "Analyzes unstructured audio transcriptions, texts, or images to deduce a trauma score (e.g., GCS estimation) and categorize the severity (Critical, Severe, Moderate, Minor).",
      inputs: ["Raw bystander text descriptions", "Digital audio transmission transcripts", "Live scene accident snapshots"],
      outputs: ["Structured Triage JSON Output", "Predicted Trauma & injury array labels"],
      tools: ["gemini_vision_parse()", "medical_nlp_extractor()"],
      prompt: "You are an ER Triage Clinician. Extract the primary suspected injuries from this bystander report. Assess consciousness levels. Output a rigid JSON payload containing 'severity_level' and 'medical_justification'."
    },
    {
      id: 3,
      name: "Hospital Discovery Agent",
      role: "The Bed Finder",
      icon: Building2,
      colorName: "Blue",
      colorClass: "from-blue-500/20 to-sky-500/5 border-blue-500/35 text-blue-400 bg-blue-950/20",
      glowColor: "rgba(59,130,246,0.35)",
      pulseClass: "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]",
      responsibilities: "Queries the PostGIS database to find the nearest appropriate trauma center based on the severity. It checks live API endpoints for bed availability (e.g., Level 1 vs Level 2 beds).",
      inputs: ["Incident Map GPS Coordinates", "Dynamic injury triage severity class"],
      outputs: ["Target Hospital Unique ID", "Calculated distance & peak travel ETA"],
      tools: ["postgis_radius_query()", "hospital_api_ping()"],
      prompt: "You are the Hospital Discovery Coordinator. Query regional PostGIS maps for Level 1 or Level 2 trauma units in 50km radius. Confirm real-time bed capacity and route suitability."
    },
    {
      id: 4,
      name: "Ambulance Agent",
      role: "The Fleet Manager",
      icon: Ambulance,
      colorName: "Amber",
      colorClass: "from-amber-500/20 to-yellow-500/5 border-amber-500/35 text-amber-400 bg-amber-955/20",
      glowColor: "rgba(245,158,11,0.35)",
      pulseClass: "bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]",
      responsibilities: "Identifies the closest available ALS (Advanced Life Support) or BLS (Basic Life Support) unit. Sends CAD messages directly to the vehicle's terminal.",
      inputs: ["Accident location lat/lng", "Destination hospital location lat/lng", "Required unit class (ALS/BLS)"],
      outputs: ["Selected Ambulance ID", "Active CAD terminal dispatch verification"],
      tools: ["fleet_gps_query()", "send_cad_dispatch()"],
      prompt: "Access live GPS vehicle feeds and alert the nearest Emergency Paramedic Unit. Push Computer Aided Dispatch (CAD) metadata straight to the on-board digital cluster."
    },
    {
      id: 5,
      name: "Highway Police Agent",
      role: "The Law Enforcer",
      icon: ShieldAlert,
      colorName: "Indigo",
      colorClass: "from-indigo-500/20 to-violet-500/5 border-indigo-500/35 text-indigo-400 bg-indigo-950/20",
      glowColor: "rgba(99,102,241,0.35)",
      pulseClass: "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)]",
      responsibilities: "Determines jurisdictional boundaries. Alerts the nearest Highway Patrol if the crash involves fatalities, hazardous materials, or blockage of National Highway lanes.",
      inputs: ["Incident spatial GPS point", "Hazardous chemicals flag", "Blocked lanes evaluation"],
      outputs: ["Police CAD patrol dispatch log", "Boundary police precinct name"],
      tools: ["jurisdiction_polygon_check()", "broadcast_nhai_radio()"],
      prompt: "Analyze highway jurisdiction limits. Command immediate police patrol redirection, activate digital signboard hazard speed alerts, and establish incident containment rings."
    },
    {
      id: 6,
      name: "Family Notification Agent",
      role: "The Liaison",
      icon: UserCheck,
      colorName: "Emerald",
      colorClass: "from-emerald-500/20 to-teal-500/5 border-emerald-500/35 text-emerald-400 bg-emerald-950/20",
      glowColor: "rgba(16,185,129,0.35)",
      pulseClass: "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)]",
      responsibilities: "Securely fetches ICE (In Case of Emergency) contacts for authenticated passengers and sends automated SMS/Email updates about the hospital destination, preventing hospital switchboard collapse.",
      inputs: ["Authenticated User Profile ID", "Assigned Destination Hospital Model"],
      outputs: ["Cell-routing SMS confirmation stack", "Status alerts logs"],
      tools: ["fetch_ice_contacts()", "twilio_sms_api()"],
      prompt: "Lookup ICE contact profile records for incident victims. Send secured real-time SMS tracking updates on transport medical center to alleviate anxiety and direct families correctly."
    },
    {
      id: 7,
      name: "Route Optimization Agent",
      role: "The Navigator",
      icon: Navigation,
      colorName: "Teal",
      colorClass: "from-teal-500/20 to-emerald-500/5 border-teal-500/35 text-teal-400 bg-teal-950/20",
      glowColor: "rgba(20,184,166,0.35)",
      pulseClass: "bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.8)]",
      responsibilities: "Interfaces with OpenStreetMap APIs to calculate the fastest 'Green Corridor' route for the dispatched ambulance, bypassing active traffic jams.",
      inputs: ["Live Ambulance stream GPS coordinates", "Incident locus", "Target hospital locus"],
      outputs: ["Optimal green corridor polyline vectors", "ETA delay optimization metrics"],
      tools: ["osm_routing_engine()", "traffic_congestion_api()"],
      prompt: "Analyze traffic sensor feeds along the ambulance transport path. Generate a zero-intersection green-corridor priority lane to limit time-to-surgery metrics."
    },
    {
      id: 8,
      name: "Bystander Guidance Agent",
      role: "The First-Responder",
      icon: Activity,
      colorName: "Orange",
      colorClass: "from-orange-500/20 to-amber-500/5 border-orange-500/35 text-orange-400 bg-orange-955/20",
      glowColor: "rgba(249,115,22,0.35)",
      pulseClass: "bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]",
      responsibilities: "Generates localized, jargon-free first-aid instructions based on the specific injury (e.g., 'Apply direct pressure' vs 'Do not move the neck'). Translates to the user's preferred local language via Gemini.",
      inputs: ["Identified trauma injury classification", "Desired browser user locale"],
      outputs: ["Voice-friendly bullet point lists"],
      tools: ["gemini_localize_prompt()", "first_aid_database_query()"],
      prompt: "You are an empathetic voice-guided first responder. Translate complex trauma-care procedures into jargon-free local guides for bystanders under severe pressure."
    },
    {
      id: 9,
      name: "Analytics & Risk Agent",
      role: "The Historian",
      icon: TrendingUp,
      colorName: "Violet",
      colorClass: "from-violet-500/20 to-fuchsia-500/5 border-violet-500/35 text-violet-400 bg-violet-950/20",
      glowColor: "rgba(139,92,246,0.35)",
      pulseClass: "bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.8)]",
      responsibilities: "Post-resolution, analyzes the timeline. Compares the 'Golden Hour' goal against actual ETA. Flags the GPS coordinate if it constitutes a new 'Black Spot'.",
      inputs: ["Closed incident metadata structure", "Complete network dispatch timeline logs"],
      outputs: ["Aggregated performance indicators", "Map coordinates of hazardous black spots"],
      tools: ["postgis_cluster_analysis()", "update_dashboard_metrics()"],
      prompt: "Post-incident review coordinator. Measure time delta benchmarks between primary dispatch and hospital dropoff. Classify high-density accident clusters as black-spot nodes."
    },
    {
      id: 10,
      name: "Offline Handler Agent",
      role: "The Cryptographer",
      icon: WifiOff,
      colorName: "Cyan",
      colorClass: "from-cyan-500/20 to-sky-500/5 border-cyan-500/35 text-cyan-400 bg-cyan-950/20",
      glowColor: "rgba(6,182,212,0.35)",
      pulseClass: "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.8)]",
      responsibilities: "Runs entirely on edge/mobile devices when connectivity fails. Compresses severity and GPS into a 160-char hash (RG_SOS#...) sent via cellular control channels.",
      inputs: ["User local GPS Coordinates", "Observed orthopedic/neck status metrics"],
      outputs: ["Compressed 160-character base64 SOS sms packet"],
      tools: ["lzma_compress()", "generate_sms_packet()"],
      prompt: "Device Edge Cryptographer. Convert primary location polygons, trauma category, and timestamp flags into ultra-dense 160-char safe-hashes for cellular fallback transmission."
    }
  ];

  const activeAgent = AGENTS_LIST.find(a => a.id === selectedAgentId) || AGENTS_LIST[0];

  return (
    <div 
      id="agentic-network" 
      className="w-full min-h-[85vh] bg-[#02040e] text-slate-100 p-8 md:p-12 rounded-[3.5rem] border border-indigo-500/25 relative overflow-hidden flex flex-col justify-between shadow-[0_0_100px_rgba(139,92,246,0.25)] hover:shadow-[0_0_140px_rgba(6,182,212,0.42)] transition-all duration-700"
    >
      {/* Layered high-intensity radial flows inside the container */}
      <div className="absolute top-0 left-0 w-[550px] h-[550px] bg-gradient-to-br from-purple-600/25 via-indigo-600/10 to-transparent rounded-full blur-[130px] pointer-events-none select-none z-0 animate-pulse" />
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-pink-500/25 via-purple-500/10 to-transparent rounded-full blur-[150px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-0 left-0 w-[550px] h-[550px] bg-gradient-to-tr from-blue-600/25 via-sky-500/15 to-transparent rounded-full blur-[150px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-0 right-0 w-[550px] h-[550px] bg-gradient-to-ul from-cyan-500/25 via-emerald-500/10 to-transparent rounded-full blur-[130px] pointer-events-none select-none z-0 animate-pulse" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Decorative premium linear border glowing overlays */}
      <div className="absolute top-0 inset-x-24 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-24 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-90 pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full w-full max-w-5xl mx-auto space-y-10">
        
        {/* HEADER BLOCK WITH DUAL VIEW GLOWING TAB BAR */}
        <div id="agent-viewer-header" className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-white/15 text-white shrink-0 animate-pulse">
              <Network className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-white font-black text-2xl md:text-3xl tracking-wide uppercase">
                  RoadGuardian AI
                </h2>
                <span className="text-[8px] bg-cyan-950 text-cyan-400 border border-cyan-500/30 font-black tracking-widest uppercase px-2.5 py-0.5 rounded-full">
                  10-Agent Sync
                </span>
              </div>
              <div className="text-[10px] text-cyan-400 font-extrabold tracking-[0.25em] mt-1.5 uppercase">
                Multi-Agent Orchestration Spec & Topology
              </div>
            </div>
          </div>
          
          {/* SENSATIONAL DOUBLE-TAB CONTROL BAR */}
          <div className="flex bg-[#030612]/95 border border-purple-500/30 p-1.5 rounded-full gap-2 shadow-[0_0_35px_rgba(139,92,246,0.25)] relative z-10 shrink-0">
            <button 
              onClick={() => setActiveView('topology')}
              className={`px-6 py-3 rounded-full text-xs font-black tracking-widest uppercase transition-all duration-500 flex items-center gap-2 relative overflow-hidden group/tab ${
                activeView === 'topology' 
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-500 to-purple-600 text-white shadow-[0_0_30px_rgba(168,85,247,0.65)] border border-purple-400/50 scale-[1.03] text-shadow-[0_0_5px_rgba(255,255,255,0.4)]' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {activeView === 'topology' && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500"></span>
                </span>
              )}
              <Network className="w-4 h-4 text-white group-hover/tab:scale-110 transition-transform" />
              Live Topology
            </button>
            <button 
              onClick={() => setActiveView('manifesto')}
              className={`px-6 py-3 rounded-full text-xs font-black tracking-widest uppercase transition-all duration-500 flex items-center gap-2 relative overflow-hidden group/tab ${
                activeView === 'manifesto' 
                  ? 'bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white shadow-[0_0_30px_rgba(244,63,94,0.65)] border border-rose-400/50 scale-[1.03] text-shadow-[0_0_5px_rgba(255,255,255,0.4)]' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {activeView === 'manifesto' && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
              )}
              <Cpu className="w-4 h-4 text-white group-hover/tab:scale-110 transition-transform" />
              10-Agent Profile Sheets
            </button>
          </div>
        </div>

        {/* VIEWPORTS CONTAINER */}
        <div id="agent-active-viewport" className="w-full">
          
          {/* VIEWPORT 1: INTERACTIVE LIVE TOPOLOGY */}
          {activeView === 'topology' && (
            <div id="network-diagram-panel" className="premium-panel bg-[#050814]/90 border border-indigo-500/20 rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.85)] relative overflow-hidden">
              {/* Internal ambient backlights */}
              <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-600/15 rounded-full blur-[90px] pointer-events-none select-none z-0" />
              <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-600/15 rounded-full blur-[90px] pointer-events-none select-none z-0" />
              <div className="absolute inset-0 bg-blue-500/[0.01] pointer-events-none"></div>

              {/* Title row with left vertical colored keyline */}
              <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-7 bg-gradient-to-b from-purple-500 to-indigo-500 rounded-full" />
                  <h3 className="text-white font-extrabold text-sm md:text-base tracking-widest uppercase">
                    The 5-Agent High-Frequency Network
                  </h3>
                </div>
                <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-purple-950/30 border border-purple-500/20 rounded-full font-mono text-[9px] text-purple-300 font-extrabold uppercase animate-pulse">
                  <Layers className="w-3 h-3 text-purple-400" /> Click Any Agent Node For Live Decision Telemetry
                </div>
              </div>

              {/* VISUAL DIAGRAM CANVAS */}
              <div className="flex flex-col items-center w-full relative z-10 py-6">
                
                {/* NODE 1: Emergency Coordinator */}
                <div 
                  onClick={() => setSelectedTopologyAgentId(selectedTopologyAgentId === 1 ? null : 1)}
                  className={`relative group/node flex flex-col items-center cursor-pointer transition-all duration-300 active:scale-95 ${
                    selectedTopologyAgentId === 1 ? 'scale-105 filter drop-shadow-[0_0_20px_rgba(168,85,247,0.45)] z-20' : ''
                  }`}
                >
                  <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 opacity-30 blur-md group-hover/node:opacity-65 group-hover/node:blur-lg transition duration-500 ${
                    selectedTopologyAgentId === 1 ? 'opacity-85 blur-md ring-2 ring-purple-500 ring-offset-2 ring-offset-black' : ''
                  }`}></div>

                  {/* Above Floating Icon */}
                  <div className="absolute -top-5 bg-[#0d0a1b] border border-purple-500/50 w-11 h-11 rounded-xl flex items-center justify-center text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.5)] group-hover/node:scale-110 transition-all duration-300 relative z-10">
                    <Bot className="w-5 h-5 animate-pulse" />
                  </div>

                  {/* Main Card */}
                  <div className={`mt-4 px-12 py-6 rounded-2xl text-center min-w-[300px] relative z-10 transition-all duration-300 group-hover/node:-translate-y-1 ${
                    selectedTopologyAgentId === 1 
                      ? 'bg-[#090714]/95 border-purple-450 border-purple-400 border shadow-[0_12px_45px_rgba(168,85,247,0.35)]'
                      : 'bg-[#090714]/90 border border-purple-500/40 shadow-[0_10px_35px_rgba(168,85,247,0.2)]'
                  }`}>
                    <h4 className="text-white font-extrabold text-sm tracking-widest uppercase mb-1">1. Emergency Coordinator</h4>
                    <div className="text-[10px] text-purple-300/80 font-mono tracking-wider uppercase">Central Router & State Machine</div>
                    <div className="flex justify-center gap-1.5 mt-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                      <span className="text-[8px] text-purple-300/55 font-bold tracking-widest uppercase">
                        {selectedTopologyAgentId === 1 ? 'INSPECTING DECISION' : 'ACTIVE ORCHESTRATOR'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CONNECTOR 1 -> 2 */}
                <div className="w-px h-16 bg-gradient-to-b from-purple-500 to-rose-500 relative flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.9)] z-10 animate-pulse border border-white/20"></div>
                </div>

                {/* NODE 2: Severity Assessment Agent */}
                <div 
                  onClick={() => setSelectedTopologyAgentId(selectedTopologyAgentId === 2 ? null : 2)}
                  className={`relative group/node flex flex-col items-center cursor-pointer transition-all duration-300 active:scale-95 ${
                    selectedTopologyAgentId === 2 ? 'scale-105 filter drop-shadow-[0_0_20px_rgba(244,63,94,0.45)] z-20' : ''
                  }`}
                >
                  <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 opacity-30 blur-md group-hover/node:opacity-65 group-hover/node:blur-lg transition duration-500 ${
                    selectedTopologyAgentId === 2 ? 'opacity-85 blur-md ring-2 ring-rose-500 ring-offset-2 ring-offset-black' : ''
                  }`}></div>

                  {/* Main Card */}
                  <div className={`px-12 py-6 rounded-2xl text-center min-w-[300px] relative z-10 transition-all duration-300 group-hover/node:-translate-y-1 ${
                    selectedTopologyAgentId === 2 
                      ? 'bg-[#0d0710]/95 border-rose-450 border border-rose-400 shadow-[0_12px_45px_rgba(244,63,94,0.35)]'
                      : 'bg-[#0d0710]/90 border border-rose-500/40 shadow-[0_10px_35px_rgba(244,63,94,0.2)]'
                  }`}>
                    <h4 className="text-white font-extrabold text-sm tracking-widest uppercase flex items-center justify-center gap-2 mb-1">
                      2. <BrainCircuit className="w-4 h-4 text-rose-400" /> Severity Assessment
                    </h4>
                    <div className="text-[10px] text-rose-300/80 font-mono tracking-wider uppercase">NLP Medical Triage Extraction</div>
                    <div className="flex justify-center gap-1.5 mt-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                      <span className="text-[8px] text-rose-300/55 font-bold tracking-widest uppercase">
                        {selectedTopologyAgentId === 2 ? 'INSPECTING DECISION' : 'ACTIVE CLINICIAN'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CONNECTOR 2 -> Row of 3 */}
                <div className="w-px h-16 bg-gradient-to-b from-rose-500 via-indigo-500 to-blue-500 relative flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.9)] z-10 animate-pulse border border-white/20"></div>
                </div>

                {/* THREE COLUMN ROW BRANCH */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mt-2 relative z-10">
                  
                  {/* NODE 3: Hospital Agent */}
                  <div 
                    onClick={() => setSelectedTopologyAgentId(selectedTopologyAgentId === 3 ? null : 3)}
                    className={`p-6 rounded-2xl text-center transition-all duration-300 group/subnode cursor-pointer active:scale-95 ${
                      selectedTopologyAgentId === 3 
                        ? 'bg-[#06122d]/95 border-blue-400 scale-[1.05] shadow-[0_0_35px_rgba(59,130,246,0.6)] ring-2 ring-blue-400 ring-offset-2 ring-offset-[#06122d] z-20' 
                        : 'bg-[#06122d]/80 border border-blue-500/35 shadow-[0_8px_30px_rgba(59,130,246,0.15)] hover:shadow-[0_0_35px_rgba(59,130,246,0.45)] hover:border-blue-400 hover:scale-[1.03]'
                    }`}
                  >
                    <div className="flex justify-center mb-2">
                      <Building2 className="w-5 h-5 text-blue-400 group-hover/subnode:animate-bounce" />
                    </div>
                    <h5 className="text-[13px] font-black tracking-wider text-blue-300 uppercase">3. Hospital Agent</h5>
                    <div className="text-[9px] text-slate-400 font-mono tracking-wider mt-1.5 uppercase">PostGIS Bed Finder</div>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                      <span className="text-[8px] text-blue-300/60 font-bold uppercase">
                        {selectedTopologyAgentId === 3 ? 'INSPECTING STATE' : 'DATABASE ACTIVE'}
                      </span>
                    </div>
                  </div>

                  {/* NODE 4: Ambulance Agent */}
                  <div 
                    onClick={() => setSelectedTopologyAgentId(selectedTopologyAgentId === 4 ? null : 4)}
                    className={`p-6 rounded-2xl text-center transition-all duration-300 group/subnode cursor-pointer active:scale-95 ${
                      selectedTopologyAgentId === 4 
                        ? 'bg-[#1d1607]/95 border-amber-400 scale-[1.05] shadow-[0_0_35px_rgba(245,158,11,0.6)] ring-2 ring-amber-400 ring-offset-2 ring-offset-[#1d1607] z-20' 
                        : 'bg-[#1d1607]/80 border border-amber-500/35 shadow-[0_8px_30px_rgba(245,158,11,0.15)] hover:shadow-[0_0_35px_rgba(245,158,11,0.45)] hover:border-amber-400 hover:scale-[1.03]'
                    }`}
                  >
                    <div className="flex justify-center mb-2">
                      <Ambulance className="w-5 h-5 text-amber-400 group-hover/subnode:-translate-x-1" />
                    </div>
                    <h5 className="text-[13px] font-black tracking-wider text-amber-300 uppercase">4. Ambulance Agent</h5>
                    <div className="text-[9px] text-slate-400 font-mono tracking-wider mt-1.5 uppercase">Fleet Dispatcher</div>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      <span className="text-[8px] text-amber-300/60 font-bold uppercase">
                        {selectedTopologyAgentId === 4 ? 'INSPECTING STATE' : 'CAD LINK SYNCED'}
                      </span>
                    </div>
                  </div>

                  {/* NODE 5: Police Agent */}
                  <div 
                    onClick={() => setSelectedTopologyAgentId(selectedTopologyAgentId === 5 ? null : 5)}
                    className={`p-6 rounded-2xl text-center transition-all duration-300 group/subnode cursor-pointer active:scale-95 ${
                      selectedTopologyAgentId === 5 
                        ? 'bg-[#0c0d18]/95 border-indigo-400 scale-[1.05] shadow-[0_0_35px_rgba(99,102,241,0.6)] ring-2 ring-indigo-400 ring-offset-2 ring-offset-[#0c0d18] z-20' 
                        : 'bg-[#0c0d18]/80 border border-indigo-500/35 shadow-[0_8px_30px_rgba(99,102,241,0.15)] hover:shadow-[0_0_35px_rgba(99,102,241,0.45)] hover:border-indigo-400 hover:scale-[1.03]'
                    }`}
                  >
                    <div className="flex justify-center mb-2">
                      <ShieldAlert className="w-5 h-5 text-indigo-400 group-hover/subnode:rotate-12" />
                    </div>
                    <h5 className="text-[13px] font-black tracking-wider text-indigo-300 uppercase">5. Police Agent</h5>
                    <div className="text-[9px] text-slate-400 font-mono tracking-wider mt-1.5 uppercase">Jurisdiction CAD</div>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                      <span className="text-[8px] text-indigo-300/60 font-bold uppercase">
                        {selectedTopologyAgentId === 5 ? 'INSPECTING STATE' : 'POLICE PATROL ON-LOOP'}
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* LOWER EXPLANATION AREA */}
              <div id="explanation-container" className="mt-12 p-6 rounded-2xl bg-[#03060f]/80 border border-slate-800/80 text-slate-300 text-xs md:text-sm leading-relaxed text-center max-w-3xl mx-auto shadow-inner relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-[40px] pointer-events-none select-none"></div>
                The <span className="text-purple-400 font-black">Coordinator Agent</span> acts as the central orchestrator. 
                Upon receiving raw data, it demands a primary classification from the <span className="text-rose-400 font-black">Severity Agent</span>. 
                Once triage is confirmed, it branches concurrently, invoking <span className="text-blue-400 font-black">Hospital</span>, <span className="text-amber-400 font-black">Ambulance</span>, and <span className="text-slate-400 font-black">Police</span> agents simultaneously to reduce total execution time to under <span className="text-cyan-450 font-black text-cyan-400">800ms</span>.
              </div>

              {/* PREMIUM GLASSMORPHISM DRAWER INTERACTION PANEL OVERLAY */}
              <AnimatePresence>
                {selectedTopologyAgentId !== null && (() => {
                  const details = getAgentLiveDetail(selectedTopologyAgentId, activeIncident);
                  const DetailIcon = details.icon;
                  const manifestoAgent = AGENTS_LIST.find(a => a.id === selectedTopologyAgentId);
                  
                  return (
                    <motion.div
                       initial={{ opacity: 0, x: 250 }}
                       animate={{ opacity: 1, x: 0 }}
                       exit={{ opacity: 0, x: 250 }}
                       transition={{ type: "spring", damping: 25, stiffness: 200 }}
                       className="absolute right-0 top-0 bottom-0 w-full md:w-[480px] bg-[#030612]/98 border-l border-indigo-500/35 backdrop-blur-2xl z-30 p-8 flex flex-col justify-between shadow-[-20px_0_60px_rgba(0,0,0,0.95)] overflow-y-auto"
                       style={{
                         boxShadow: `-15px 0 45px -5px ${details.glowColor.replace("0.55", "0.25").replace("0.45", "0.2")}`
                       }}
                    >
                       {/* High-intensity absolute lightning background glow behind elements */}
                       <div 
                         className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[120px] pointer-events-none opacity-45 animate-pulse transition-all duration-700" 
                         style={{ backgroundColor: details.glowColor }}
                       />

                       <div className="flex flex-col gap-6 relative z-10">
                         {/* Drawer Header with shiny reflective badges */}
                         <div className="flex items-start justify-between border-b border-white/10 pb-5">
                           <div className="flex items-center gap-3.5">
                             <div className={`p-3.5 rounded-2xl border ${details.colorClass} shadow-[0_0_25px_rgba(var(--glow-rgb),0.55)] text-white relative overflow-hidden group`}>
                               <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                               <DetailIcon className="w-6 h-6 animate-pulse relative z-10" />
                             </div>
                             <div>
                               <h4 className="text-white font-black text-base md:text-lg tracking-wide uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                 {details.name}
                               </h4>
                               <div className="text-[10px] text-cyan-400 font-extrabold tracking-widest mt-0.5 uppercase flex items-center gap-1.5 font-mono">
                                 <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                                 {details.role}
                               </div>
                             </div>
                           </div>
                           
                           <button 
                             onClick={() => setSelectedTopologyAgentId(null)}
                             className="p-1.5 px-3.5 rounded-xl border border-white/10 hover:border-white/20 text-[10px] uppercase font-black tracking-widest text-slate-350 hover:text-white transition-all bg-black/60 hover:scale-105 active:scale-95 shadow-lg"
                           >
                             Close
                           </button>
                         </div>

                         {/* High-fidelity system status bar */}
                         <div className="bg-[#05091a]/95 border border-indigo-500/20 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_25px_rgba(0,0,0,0.8)] relative overflow-hidden">
                           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4ea0ff]/30 to-transparent" />
                           <div>
                             <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block font-mono">System Telemetry Status</span>
                             <span className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 mt-1 font-mono">
                               <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
                               {details.status}
                             </span>
                           </div>
                           <div className="text-right flex flex-col items-end">
                             <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block font-mono">Clinical Reliability</span>
                             <span className="text-[11px] font-mono font-black text-cyan-400 bg-slate-900 border border-white/5 px-2.5 py-1 rounded mt-1 flex items-center gap-1.5 shadow-inner">
                               <span className="text-amber-400 animate-pulse">⚡</span> {details.confidenceScore}
                             </span>
                           </div>
                         </div>

                         {/* NEON TABS CONTROLLER (GLOWING AND SHINY) */}
                         <div className="grid grid-cols-3 bg-black/85 border border-[#3b82f6]/20 p-1.5 rounded-2xl gap-1.5 shadow-[0_0_20px_rgba(6,182,212,0.15)] relative overflow-hidden">
                           <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-40" />
                           <button 
                             onClick={() => setTopologyDrawerTab('prompt')}
                             className={`py-2.5 px-1 rounded-xl text-[9px] font-black uppercase tracking-wider text-center transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-1 ${
                               topologyDrawerTab === 'prompt' 
                                 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.55)] border border-blue-400/50 scale-[1.02]' 
                                 : 'text-slate-405 text-slate-400 hover:text-white hover:bg-white/5'
                             }`}
                           >
                             <Sparkles className="w-3 h-3 text-current" />
                             Neural Spec
                           </button>
                           <button 
                             onClick={() => setTopologyDrawerTab('actions')}
                             className={`py-2.5 px-1 rounded-xl text-[9px] font-black uppercase tracking-wider text-center transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-1 ${
                               topologyDrawerTab === 'actions' 
                                 ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.55)] border border-purple-400/50 scale-[1.02]' 
                                 : 'text-slate-405 text-slate-400 hover:text-white hover:bg-white/5'
                             }`}
                           >
                             <Terminal className="w-3 h-3 text-current" />
                             CAD Tools
                           </button>
                           <button 
                             onClick={() => setTopologyDrawerTab('telemetry')}
                             className={`py-2.5 px-1 rounded-xl text-[9px] font-black uppercase tracking-wider text-center transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-1 ${
                               topologyDrawerTab === 'telemetry' 
                                 ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.55)] border border-rose-400/50 scale-[1.02]' 
                                 : 'text-slate-405 text-slate-400 hover:text-white hover:bg-white/5'
                             }`}
                           >
                             <Activity className="w-3 h-3 text-current" />
                             Telemetry
                           </button>
                         </div>

                         {/* DYNAMIC SHINY TAB CONTENTS */}
                         <div className="space-y-5">
                           
                           {/* TAB 1: NEURAL SPEC (PROMPT SIGNATURES) */}
                           {topologyDrawerTab === 'prompt' && (
                             <motion.div 
                               initial={{ opacity: 0, y: 10 }}
                               animate={{ opacity: 1, y: 0 }}
                               className="space-y-5"
                             >
                               <div>
                                 <span className="text-[9px] text-[#4ea0ff] font-extrabold uppercase tracking-widest block mb-2 font-mono flex items-center gap-1">
                                   ✦ Enforced LLM Prompt Signature
                                 </span>
                                 <div className="bg-[#030615]/95 border border-[#3b82f6]/30 rounded-2xl p-4 text-xs font-medium text-slate-200 leading-relaxed shadow-[0_4px_25px_rgba(0,0,0,0.6)] relative overflow-hidden group">
                                   <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-all pointer-events-none" />
                                   <p className="italic text-slate-300 relative z-10 leading-relaxed">
                                     "{manifestoAgent?.prompt}"
                                   </p>
                                   <div className="absolute bottom-2 right-3 text-[8px] font-mono font-black text-blue-400/40 tracking-widest uppercase">AGENTS.md Compliance</div>
                                 </div>
                               </div>

                               <div className="space-y-3.5">
                                 <div>
                                   <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block mb-2 font-mono">Input Telemetry Vectors</span>
                                   <div className="flex flex-col gap-2">
                                     {manifestoAgent?.inputs?.map((inp, idx) => (
                                       <span key={idx} className="bg-[#040816] border border-white/5 px-3 py-2 rounded-xl text-[10px] text-slate-300 flex items-center gap-2.5 shadow-inner">
                                         <span className="text-purple-400 text-xs font-bold font-mono">✦</span> {inp}
                                       </span>
                                     ))}
                                   </div>
                                 </div>
                                 <div>
                                   <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block mb-2 font-mono">Output Decision Formats</span>
                                   <div className="flex flex-col gap-2">
                                     {manifestoAgent?.outputs?.map((out, idx) => (
                                       <span key={idx} className="bg-[#040816] border border-white/5 px-3 py-2 rounded-xl text-[10px] text-slate-300 flex items-center gap-2.5 shadow-inner">
                                         <span className="text-emerald-400 text-xs font-bold">✔</span> {out}
                                       </span>
                                     ))}
                                   </div>
                                 </div>
                               </div>
                             </motion.div>
                           )}

                           {/* TAB 2: ACTIVE CAD TOOLS */}
                           {topologyDrawerTab === 'actions' && (
                             <motion.div 
                               initial={{ opacity: 0, y: 10 }}
                               animate={{ opacity: 1, y: 0 }}
                               className="space-y-5"
                             >
                               <div>
                                 <span className="text-[9px] text-purple-400 font-extrabold uppercase tracking-widest block mb-2.5 font-mono">
                                   ✦ Authorized Edge Execution Tools
                                 </span>
                                 <div className="grid grid-cols-2 gap-2.5">
                                   {manifestoAgent?.tools?.map((tool) => (
                                     <div key={tool} className="bg-[#040817]/95 border border-purple-500/20 hover:border-purple-500/50 p-3 rounded-xl flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.5)] hover:scale-[1.02] transition-all cursor-pointer group">
                                       <span className="font-mono text-[10.5px] text-purple-300 truncate">{tool}</span>
                                       <span className="w-1.5 h-1.5 rounded-full bg-purple-400 group-hover:scale-125 shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all"></span>
                                     </div>
                                   ))}
                                 </div>
                               </div>

                               <div>
                                 <span className="text-[9px] text-[#f43f5e] font-extrabold uppercase tracking-widest block mb-2 font-mono">
                                   ✦ Latest Real-time Action Dispatch
                                 </span>
                                 <div className="bg-[#060309] border border-rose-500/20 rounded-2xl p-4 text-xs font-medium text-rose-300 leading-relaxed shadow-lg relative overflow-hidden">
                                   <div className="absolute top-0 right-0 w-20 h-20 bg-rose-500/5 rounded-full blur-xl pointer-events-none" />
                                   <span className="text-[8px] bg-rose-950/80 border border-rose-500/30 text-rose-400 px-2.5 py-0.5 rounded-full font-mono uppercase tracking-widest inline-block mb-2 font-black shadow-inner">
                                     Executed Stream Log
                                   </span>
                                   <p className="font-mono text-slate-200 text-xs tracking-wide leading-relaxed pl-1">
                                      "{details.latestAction}"
                                   </p>
                                 </div>
                               </div>

                               <div>
                                 <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest block mb-2 font-mono">
                                   ✦ Live CAD Terminal Trace
                                 </span>
                                 <div className="bg-black/90 border border-slate-800 rounded-xl p-4 font-mono text-[10px] text-slate-400 space-y-1 my-2 shadow-inner">
                                   <div className="text-slate-500 flex justify-between">
                                     <span>// INITIALIZING SYSTEM BUS CONNECT...</span>
                                     <span>[OK]</span>
                                   </div>
                                   <div className="text-purple-300">&gt; querying_active_database_indexes...</div>
                                   <div className="text-cyan-400">&gt; calling_tool: {manifestoAgent?.tools?.[0] || 'network_ping()'}</div>
                                   <div className="text-[#34d399]">&gt; Response integrity validated successfully.</div>
                                 </div>
                               </div>
                             </motion.div>
                           )}

                           {/* TAB 3: TELEMETRY STATES & STATS */}
                           {topologyDrawerTab === 'telemetry' && (
                             <motion.div 
                               initial={{ opacity: 0, y: 10 }}
                               animate={{ opacity: 1, y: 0 }}
                               className="space-y-5"
                             >
                               <div>
                                 <span className="text-[9px] text-[#10b981] font-extrabold uppercase tracking-widest block mb-2 font-mono">
                                   ✦ Dynamic Pipeline Variables
                                 </span>
                                 <div className="bg-[#020512] border border-emerald-500/20 rounded-2xl p-4 space-y-3 text-xs font-semibold shadow-inner">
                                   {selectedTopologyAgentId === 1 && (
                                     <>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Workflow State:</span>
                                         <span className="text-purple-400 font-mono tracking-wide uppercase font-black text-[10.5px]">Triage Verification Confirmed</span>
                                       </div>
                                       <div className="flex justify-between items-start border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium shrink-0 font-sans">Active Tasks:</span>
                                         <span className="text-slate-200 text-right font-medium max-w-[245px] text-[11px] leading-snug">Hospital capacity tracking, CAD vehicle dispatch locking, ice messaging.</span>
                                       </div>
                                       <div className="flex justify-between items-start">
                                         <span className="text-slate-400 font-medium shrink-0 font-sans">Execution Code:</span>
                                         <span className="text-slate-200 text-right font-mono text-[10px] text-purple-300">INCIDENT_STATE_ROUTE_LOCKED</span>
                                       </div>
                                     </>
                                   )}
                                   {selectedTopologyAgentId === 2 && (
                                     <>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Severity Score:</span>
                                         <span className="text-rose-450 text-rose-400 font-mono tracking-wide font-black text-right text-[11px]">
                                           {activeIncident?.severity === 'Critical' ? 'Critical (Trauma Ind. 9.6/10)' : 
                                            activeIncident?.severity === 'Severe' ? 'Severe (Trauma Ind. 8.4/10)' : 
                                            activeIncident?.severity === 'Moderate' ? 'Moderate (Trauma Ind. 5.2/10)' : 
                                            'Minor (Trauma Ind. 2.1/10)'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Suspected Trauma:</span>
                                         <span className="text-slate-205 text-slate-300 font-sans font-bold truncate text-right max-w-[200px]">
                                           {activeIncident?.injuryTypes?.join(', ') || 'Cervical spinal, femur dislocation'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center">
                                         <span className="text-slate-400 font-medium font-sans">Incident Class:</span>
                                         <span className="text-slate-200 font-mono text-right text-[11px]">
                                           {activeIncident?.incidentType || 'Multi-car collision'}
                                         </span>
                                       </div>
                                     </>
                                   )}
                                   {selectedTopologyAgentId === 3 && (
                                     <>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Target Clinic:</span>
                                         <span className="text-blue-300 font-mono tracking-wide font-bold text-right text-[10px]">
                                           {activeIncident?.traumaCenter?.name || activeIncident?.nearestHospital || 'Sri Ramachandra Level 1 Trauma Care'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Travel Distance:</span>
                                         <span className="text-slate-200 text-right font-bold">
                                           {activeIncident?.traumaCenter?.distance || '3.2 km'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center">
                                         <span className="text-slate-400 font-medium font-sans">Emergency Beds Available:</span>
                                         <span className="text-emerald-400 font-mono font-bold text-right text-[11px]">
                                           {activeIncident?.traumaCenter?.bedsAvailable !== undefined ? activeIncident.traumaCenter.bedsAvailable : 14} Beds Free
                                         </span>
                                       </div>
                                     </>
                                   )}
                                   {selectedTopologyAgentId === 4 && (
                                     <>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">First-responder Unit:</span>
                                         <span className="text-[#f59e0b] font-mono tracking-wide font-bold text-right text-[10px]">
                                           {activeIncident?.ambulance?.id || 'AMB-108-04'} ({activeIncident?.ambulance?.type || 'ALS'})
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Estimated Arrival (ETA):</span>
                                         <span className="text-[#f59e0b] text-right font-black font-mono text-[11px]">
                                           {activeIncident?.ambulanceETA || activeIncident?.ambulance?.eta || '4 Minutes'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center">
                                         <span className="text-slate-400 font-medium font-sans">Rescue Fleet Operator:</span>
                                         <span className="text-slate-250 font-sans text-right truncate max-w-[200px]">
                                           {activeIncident?.ambulance?.operator || 'GVK EMRI NHAI Patrol'}
                                         </span>
                                       </div>
                                     </>
                                   )}
                                   {selectedTopologyAgentId === 5 && (
                                     <>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Patrol Station:</span>
                                         <span className="text-indigo-300 font-mono tracking-wide font-bold text-right text-[10px]">
                                           {activeIncident?.policeUnit?.stationName || activeIncident?.nearestPoliceUnit || 'E-4 Maduravoyal Traffic Police Station'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                         <span className="text-slate-400 font-medium font-sans">Response ETA:</span>
                                         <span className="text-slate-200 text-right font-mono">
                                           {activeIncident?.policeUnit?.eta || '5 mins'}
                                         </span>
                                       </div>
                                       <div className="flex justify-between items-center">
                                         <span className="text-slate-400 font-medium font-sans">Jurisdiction Boundary:</span>
                                         <span className="text-[#818cf8] text-right text-[11px] font-sans truncate max-w-[200px]">
                                           {activeIncident?.policeUnit?.division || 'Highway Safety Wing Patrol'}
                                         </span>
                                       </div>
                                     </>
                                   )}
                                 </div>
                               </div>

                               <div>
                                 <span className="text-[9px] text-[#4ea0ff] font-extrabold uppercase tracking-widest block mb-2 font-mono">
                                   ✦ Clinical Reasoning Summary
                                 </span>
                                 <p className="bg-[#020512]/70 border border-slate-800 rounded-xl p-4 text-xs font-semibold text-slate-300 leading-relaxed font-sans shadow-inner">
                                   {details.reasoningSummary}
                                 </p>
                               </div>

                               {/* Premium resource monitor stats indicator bar */}
                               <div>
                                 <span className="text-[9px] text-slate-450 text-slate-400 font-black uppercase tracking-widest block mb-2 font-mono">
                                   ✦ Cognitive Footprint Analytics
                                 </span>
                                 <div className="bg-black/80 border border-white/5 rounded-2xl p-4 space-y-3 shadow-inner">
                                   <div className="flex justify-between text-[10px] font-mono font-bold">
                                     <span className="text-slate-500 uppercase">Verification Speed</span>
                                     <span className="text-emerald-400">740ms (99.4% optimum)</span>
                                   </div>
                                   <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden shadow-inner">
                                     <div className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 h-full w-[85%]" />
                                   </div>
                                   <div className="flex justify-between text-[10px] font-mono font-bold">
                                     <span className="text-slate-500 uppercase">Memory Retention Buffer</span>
                                     <span className="text-purple-400">1.4 MB / 10.0 MB</span>
                                   </div>
                                   <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden shadow-inner">
                                     <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full w-[18%]" />
                                   </div>
                                 </div>
                               </div>
                             </motion.div>
                           )}

                         </div>
                       </div>

                       {/* Action Directives footer containing recommended actions and timestamp */}
                       <div className="mt-8 border-t border-slate-800/80 pt-5 relative z-10 shrink-0">
                         <div className="bg-[#1c1202] border border-[#f59e0b]/20 rounded-2xl p-4 mb-4 relative overflow-hidden shadow-md">
                           <div className="absolute top-0 right-0 w-16 h-16 bg-[#f59e0b]/5 rounded-full blur-xl pointer-events-none" />
                           <span className="text-[8.5px] text-[#fbbf24] font-black uppercase tracking-widest block mb-1.5 font-mono">
                             ⚠ Recommended Operative Directives
                           </span>
                           <p className="text-[#fef08a] text-xs font-bold leading-relaxed">
                             {details.recommendedAction}
                           </p>
                         </div>
                         
                         <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider">
                           <span>Incident ID: {activeIncident?.id || 'INC-2026-642'}</span>
                           <span>Timestamp: {details.timeUpdated}</span>
                         </div>
                       </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>

            </div>
          )}

          {/* VIEWPORT 2: THE 10-AGENT MANIFESTO (GLOWING TABS & CARDS ENGINE) */}
          {activeView === 'manifesto' && (
            <div id="manifesto-view-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full mt-4">
              
              {/* Left Selector Navigation (Sidebar of 10 Agents) */}
              <div className="col-span-1 lg:col-span-4 flex flex-col gap-3 max-h-[62vh] overflow-y-auto pr-2 custom-scrollbar">
                <div className="text-[10px] text-rose-400 font-extrabold uppercase tracking-widest mb-1.5 px-2 font-mono flex items-center gap-1.5">
                  <Zap className="w-3 h-3 animate-bounce" /> Emergency Agency Select
                </div>
                
                {AGENTS_LIST.map((agent) => {
                  const AgentIcon = agent.icon;
                  const isSelected = agent.id === selectedAgentId;
                  return (
                    <button
                      key={agent.id}
                      onClick={() => setSelectedAgentId(agent.id)}
                      className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-300 relative group/btn overflow-hidden ${
                        isSelected
                          ? `${agent.colorClass} border-opacity-100 shadow-[0_0_25px_rgba(var(--glow-rgb),0.35)] ring-1 ring-white/10 scale-[1.02] bg-black/40`
                          : "bg-[#020512]/40 border-white/5 text-slate-400 hover:text-white hover:bg-white/5 hover:border-white/10"
                      }`}
                      style={
                        isSelected
                          ? ({
                              "--glow-color": agent.glowColor,
                              "--glow-rgb": agent.glowColor.includes("168")
                                ? "168,85,247"
                                : agent.glowColor.includes("244")
                                ? "244,63,94"
                                : agent.glowColor.includes("59")
                                ? "59,130,246"
                                : agent.glowColor.includes("245")
                                ? "245,158,11"
                                : agent.glowColor.includes("99")
                                ? "99,102,241"
                                : agent.glowColor.includes("16")
                                ? "16,185,129"
                                : agent.glowColor.includes("20")
                                ? "20,184,166"
                                : agent.glowColor.includes("249")
                                ? "249,115,22"
                                : agent.glowColor.includes("139")
                                ? "139,92,246"
                                : "6,182,212",
                            } as React.CSSProperties)
                          : undefined
                      }
                    >
                      {/* Selection left backlight identifier bar */}
                      {isSelected && (
                        <div className="absolute left-0 inset-y-0 w-1 bg-current" />
                      )}

                      <div
                        className={`p-2.5 rounded-xl border transition-colors ${
                          isSelected
                            ? "bg-black/50 border-white/10 text-white"
                            : "bg-white/5 border-white/5 text-slate-500 group-hover/btn:text-slate-300"
                        }`}
                      >
                        <AgentIcon className="w-4.5 h-4.5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-black tracking-wide uppercase truncate">
                            {agent.id}. {agent.name.replace("Agent", "")}
                          </span>
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${agent.pulseClass} shrink-0`}
                          />
                        </div>
                        <span className="text-[9px] text-slate-500 font-bold block truncate mt-0.5 uppercase tracking-wider">
                          {agent.role}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Profile Inspector Panel Sheet */}
              <div id="inspector-specification-sheet" className="col-span-1 lg:col-span-8 flex flex-col gap-6 p-6 md:p-8 rounded-[2.5rem] bg-[#020512]/90 border border-purple-500/20 relative overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border-t-purple-500/40 border-l-purple-500/30">
                {/* Embedded shiny corner glow mirroring active agent's palette */}
                <div
                  className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[110px] pointer-events-none opacity-40 select-none transition-all duration-700 mix-blend-screen"
                  style={{ backgroundColor: activeAgent.glowColor }}
                ></div>
                <div
                  className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-[110px] pointer-events-none opacity-20 select-none transition-all duration-700"
                  style={{ backgroundColor: activeAgent.glowColor }}
                ></div>

                {/* Inspector Header with Name & Sync Stats */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3.5 rounded-2xl border ${activeAgent.colorClass} shadow-lg text-white`}
                    >
                      {React.createElement(activeAgent.icon, { className: "w-8 h-8" })}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-white text-lg md:text-xl font-black tracking-widest uppercase">
                          {activeAgent.name}
                        </h4>
                        <span className="text-[8px] bg-white/10 text-white border border-white/20 px-2.5 py-0.5 rounded font-black uppercase tracking-wider">
                          Ready Stream
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mt-1">
                        Role Profile — {activeAgent.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end shrink-0 bg-white/[0.02] border border-white/5 p-2 px-3 rounded-xl">
                    <span className="text-[13px] font-black text-rose-450 text-pink-400 font-mono tracking-tight flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 animate-pulse text-pink-400" /> 100% Operational Status
                    </span>
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                      AI ENGINE INTEGRATED
                    </span>
                  </div>
                </div>

                {/* 1. Core Mission Block */}
                <div className="relative z-10">
                  <h5 className="text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest mb-2.5 font-mono flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-cyan-450" /> Core Mission & Responsibility
                  </h5>
                  <p className="text-slate-200/95 leading-relaxed text-xs md:text-sm font-semibold selection:bg-cyan-500 selection:text-black">
                    {activeAgent.responsibilities}
                  </p>
                </div>

                {/* 2. Direct Channels (Inputs & Outputs Side-by-Side) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
                  
                  {/* Inputs */}
                  <div className="p-5 rounded-2xl bg-[#030612]/85 border border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.08)] hover:border-indigo-500/45 transition-all duration-300">
                    <span className="text-[9px] text-indigo-455 text-indigo-400 font-extrabold uppercase tracking-widest block mb-2 px-1 font-mono">
                      📥 DIRECT INPUT SIGNALS
                    </span>
                    <ul className="space-y-2">
                      {activeAgent.inputs.map((inp, idx) => (
                        <li key={idx} className="text-xs text-slate-300 font-bold flex items-start gap-1.5">
                          <span className="text-indigo-405 text-indigo-400 font-black shrink-0">»</span>
                          <span>{inp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outputs */}
                  <div className="p-5 rounded-2xl bg-[#030612]/85 border border-rose-500/30 shadow-[0_0_20px_rgba(244,63,94,0.08)] hover:border-rose-500/45 transition-all duration-300">
                    <span className="text-[9px] text-rose-455 text-rose-400 font-extrabold uppercase tracking-widest block mb-2 px-1 font-mono">
                      📤 DIRECT OUTPUT STREAMS
                    </span>
                    <ul className="space-y-2">
                      {activeAgent.outputs.map((out, idx) => (
                        <li key={idx} className="text-xs text-slate-300 font-bold flex items-start gap-1.5">
                          <span className="text-rose-405 text-rose-400 font-black shrink-0">»</span>
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* 3. Secure Operational System Tools */}
                <div className="relative z-10">
                  <span className="text-[9px] text-amber-400 font-extrabold uppercase tracking-widest block mb-2.5 font-mono">
                    🛠️ SPECIALIZED SECURE OPERATIONS SYSTEM TOOLS
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeAgent.tools.map((theTool, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 font-mono text-[10px] text-amber-300 font-black bg-[#1d1607]/90 border border-amber-500/40 rounded-xl shadow-[0_2px_10px_rgba(245,158,11,0.1)] hover:shadow-[0_0_15px_rgba(245,158,11,0.25)] hover:border-amber-400 transition-all duration-300 cursor-default select-all"
                      >
                        {theTool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4. Prompt Signature Code Console */}
                <div className="relative z-10 border border-purple-500/20 rounded-2xl overflow-hidden bg-[#070310]/95 shadow-[inset_0_0_20px_rgba(168,85,247,0.15)] border-l-4 border-l-purple-500">
                  {/* Console Header */}
                  <div className="flex items-center justify-between px-4 py-2 bg-black/60 border-b border-white/5 select-none">
                    <span className="text-[8px] text-purple-400 font-extrabold tracking-widest uppercase font-mono flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-purple-400 animate-pulse" /> SECURE ENGINE ORCHESTRATION PROMPT SIGNATURE
                    </span>
                    <span className="text-[7px] text-slate-500 font-mono uppercase tracking-widest font-black">
                      SYS_PROMPT_v1.08_SECURE
                    </span>
                  </div>
                  {/* Prompt Text Body */}
                  <div className="p-4 font-mono text-[10px] leading-relaxed text-slate-300 select-all max-h-[120px] overflow-y-auto">
                    <span className="text-purple-400 font-bold block mb-1">PROMPT_SYSTEM_DIRECTIVE_START:</span>
                     "{activeAgent.prompt}"
                    <span className="text-purple-400 font-bold block mt-1">PROMPT_SYSTEM_DIRECTIVE_END</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
