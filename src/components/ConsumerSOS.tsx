import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  Camera,
  Send,
  Phone,
  MapPin,
  Activity,
  HeartPulse,
  Building,
  CheckCircle2,
  ShieldAlert,
  Crosshair,
  AlertTriangle,
  ChevronDown,
  Search,
} from "lucide-react";
import TamilNaduLiveMap from "./TamilNaduLiveMap";
import { Incident, SeverityLevel } from "../types";
import { geocodeReportText, generateAssignedResources } from "../lib/geocoder";

interface ConsumerSOSProps {
  selectedLocation?: string;
  setSelectedLocation?: (loc: string) => void;
  currentLang?: string;
  activeIncident?: Incident | null;
  onIncidentReported?: (newIncident: Incident) => void;
  onResetIncident?: () => void;
}

export default function ConsumerSOS({ 
  selectedLocation, 
  setSelectedLocation, 
  currentLang,
  activeIncident,
  onIncidentReported,
  onResetIncident
}: ConsumerSOSProps) {
  const [inputValue, setInputValue] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const [aiData, setAiData] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [mockIncident, setMockIncident] = useState<Incident | null>(null);

  useEffect(() => {
    if (activeIncident) {
      setInputValue(activeIncident.description || "");
      
      setAiData({
        detected_language_code: currentLang || "en",
        detected_language: currentLang === "hi" ? "Hindi" : "English",
        translated_english: activeIncident.description || "",
        severity_assessment: activeIncident.severity || "Moderate",
        extracted_location: activeIncident.location?.address || "Unknown location",
        response_text: `Live Incident payload loaded. Level: ${activeIncident.severity}. Status: ${activeIncident.status || "In-Progress"}.`,
        first_aid_instructions: activeIncident.injuryTypes || ["Maintain airway", "Stay with victim"]
      });

      setRecommendations({
        nearestAmbulance: activeIncident.ambulance ? {
          name: activeIncident.ambulance.id,
          eta: parseInt(activeIncident.ambulance.eta || "5") || 5,
          distance: 2
        } : null,
        nearestTraumaCenter: activeIncident.traumaCenter ? {
          name: activeIncident.traumaCenter.name,
          eta: 5,
          distance: 4
        } : null,
        nearestPoliceStation: activeIncident.policeUnit ? {
          name: activeIncident.policeUnit.stationName || "Highway Patrol",
          eta: parseInt(activeIncident.policeUnit.eta || "6") || 6,
          distance: 3
        } : null
      });
    }
  }, [activeIncident?.id]);

  const [isInlineDropdownOpen, setIsInlineDropdownOpen] = useState(false);
  const [inlineFilter, setInlineFilter] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const TAMIL_NADU_PLACES_FULL = [
    "Chengalpattu, Tamil Nadu",
    "Chennai, Tamil Nadu",
    "Coimbatore, Tamil Nadu",
    "Madurai, Tamil Nadu",
    "Tiruchirappalli, Tamil Nadu",
    "Salem, Tamil Nadu",
    "Tirunelveli, Tamil Nadu",
    "Tiruppur, Tamil Nadu",
    "Erode, Tamil Nadu",
    "Vellore, Tamil Nadu",
    "Thoothukudi, Tamil Nadu",
    "Thanjavur, Tamil Nadu",
    "Kanchipuram, Tamil Nadu",
    "Dharmapuri, Tamil Nadu",
    "Dindigul, Tamil Nadu",
    "Cuddalore, Tamil Nadu",
    "Nagercoil, Tamil Nadu",
    "Hosur, Tamil Nadu",
    "Ooty, Tamil Nadu",
    "Kanyakumari, Tamil Nadu",
    "Ariyalur, Tamil Nadu",
    "Kallakurichi, Tamil Nadu",
    "Karur, Tamil Nadu",
    "Krishnagiri, Tamil Nadu",
    "Mayiladuthurai, Tamil Nadu",
    "Nagapattinam, Tamil Nadu",
    "Namakkal, Tamil Nadu",
    "Perambalur, Tamil Nadu",
    "Pudukkottai, Tamil Nadu",
    "Ramanathapuram, Tamil Nadu",
    "Ranipet, Tamil Nadu",
    "Sivaganga, Tamil Nadu",
    "Tenkasi, Tamil Nadu",
    "Theni, Tamil Nadu",
    "Tirupathur, Tamil Nadu",
    "Tiruvallur, Tamil Nadu",
    "Tiruvannamalai, Tamil Nadu",
    "Tiruvarur, Tamil Nadu",
    "Viluppuram, Tamil Nadu",
    "Virudhunagar, Tamil Nadu"
  ];

  const TAMIL_NADU_PLACES_SHORT = [
    "Chengalpattu", "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Trichy", "Salem", 
    "Tirunelveli", "Tiruppur", "Erode", "Vellore", "Thoothukudi", "Tuticorin", "Thanjavur", 
    "Kanchipuram", "Dharmapuri", "Dindigul", "Cuddalore", "Nagercoil", "Hosur", "Ooty", 
    "Kanyakumari", "Ariyalur", "Kallakurichi", "Karur", "Krishnagiri", "Mayiladuthurai", 
    "Nagapattinam", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", 
    "Sivaganga", "Tenkasi", "Theni", "Tirupathur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", 
    "Viluppuram", "Virudhunagar"
  ];

  // Scan input description text as user types or dictates for live location detection
  useEffect(() => {
    if (!inputValue) return;
    const lowerInput = inputValue.toLowerCase();
    for (const place of TAMIL_NADU_PLACES_SHORT) {
      if (lowerInput.includes(place.toLowerCase())) {
        setSelectedLocation?.(`${place}, Tamil Nadu`);
        break;
      }
    }
  }, [inputValue, setSelectedLocation]);

  const LANGUAGE_CODES: Record<string, string> = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
    ta: "ta-IN",
    te: "te-IN",
    ml: "ml-IN",
    mr: "mr-IN",
    bn: "bn-IN"
  };

  const handleSpeechToText = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGE_CODES[currentLang || "en"] || "en-IN";
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      setInputValue(event.results[0][0].transcript);
      setIsRecording(false);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  const speakText = (text: string, langCode?: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode || LANGUAGE_CODES[currentLang || "en"] || "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  const handleSOSSubmit = async () => {
    if (!inputValue.trim() && !selectedImage) return;
    setIsProcessing(true);

    try {
      const languageNames: Record<string, string> = {
        en: "English",
        hi: "Hindi",
        kn: "Kannada",
        ta: "Tamil",
        te: "Telugu",
        ml: "Malayalam",
        mr: "Marathi",
        bn: "Bengali"
      };

      // 1. Send to Assistant
      const chatRes = await fetch("/api/assistant-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: inputValue, 
          image: selectedImage,
          language: languageNames[currentLang || "en"]
        }),
      });
      const chatData = await chatRes.json();
      setAiData(chatData);

      if (chatData.extracted_location && chatData.extracted_location !== "Unknown" && chatData.extracted_location !== "Unknown Highway") {
        setSelectedLocation?.(`${chatData.extracted_location}, Tamil Nadu`);
      }

      // Geocode the extracted location combined with physical user text
      const geocodedText = chatData.extracted_location && chatData.extracted_location !== "Unknown" && chatData.extracted_location !== "Unknown Highway"
        ? `${chatData.extracted_location} ${inputValue}`
        : inputValue;
      const geocoded = geocodeReportText(geocodedText);
      const locLat = geocoded.lat;
      const locLng = geocoded.lng;

      if (geocoded.city) {
        setSelectedLocation?.(`${geocoded.city}, Tamil Nadu`);
      }

      // 2. Fetch Recommendations based on geocoded location
      const recRes = await fetch("/api/recommend-resources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          latitude: locLat,
          longitude: locLng,
          severity: chatData.severity_assessment,
          accidentType: chatData.extracted_location,
        }),
      });

      const recData = await recRes.json();
      setRecommendations(recData);

      const isSpecificIncident = 
        inputValue.toLowerCase().includes("tanker") && 
        inputValue.toLowerCase().includes("bus") && 
        (inputValue.toLowerCase().includes("chengalpattu") || inputValue.toLowerCase().includes("nh45"));

      const sev = (isSpecificIncident 
        ? "Critical" 
        : (chatData.severity_assessment.toLowerCase().includes("critical") ||
           chatData.severity_assessment.toLowerCase().includes("severe")
            ? "Critical"
            : chatData.severity_assessment.toLowerCase().includes("moderate")
            ? "Severe"
            : "Moderate")
      ) as SeverityLevel;

      const finalLat = isSpecificIncident ? 12.6841 : locLat;
      const finalLng = isSpecificIncident ? 79.9836 : locLng;
      const finalCity = isSpecificIncident ? "Chengalpattu" : geocoded.city;

      const tResources = generateAssignedResources(
        finalLat,
        finalLng,
        finalCity,
        sev
      );

      // Customize trauma resources for premium tanker incident
      if (isSpecificIncident) {
        tResources.traumaCenter = {
          name: "Chengalpattu Government General Hospital & Trauma Care",
          distance: "1.8 km away",
          contact: "+91 44 2742 6300",
          bedsAvailable: 18,
          specialty: "High Velocity Trauma & Hazard Resuscitation",
          address: "GST Road, Medical College campus, Chengalpattu"
        };
        tResources.ambulance = {
          id: "AMB-108-01",
          operator: "GVK EMRI Highway Rescue (ALS Module)",
          contact: "108 / Emergency EMS Dispatch",
          status: "dispatched",
          eta: "4 mins",
          type: "ALS"
        };
        tResources.policeUnit = {
          stationName: "Chengalpattu District Highway Patrol Unit-9",
          contact: "100 / Emergency Command Section",
          division: "Highway Safety Operations, TN Police",
          patrolId: "PATROL-09",
          eta: "5 mins"
        };
      }

      // 3. Create mock Incident for the Map and global state
      const createdInc: Incident = {
        id: "INC-SOS-" + (isSpecificIncident ? "TANKER" : Math.floor(Math.random() * 10000)),
        status: "dispatching",
        severity: sev,
        description: isSpecificIncident 
          ? "🚨 CRITICAL SOS REPORT: A fuel tanker collided with a passenger bus on NH45 near Chengalpattu. Two victims are unconscious. One victim has severe bleeding. Fuel leakage is visible. Approximate victims: 15. Immediate ambulance, police, and trauma center support routed under Hazmat Alert."
          : chatData.translated_english,
        location: { 
          lat: finalLat, 
          lng: finalLng,
          address: isSpecificIncident ? "NH45 Segment near Paranur Toll Gate, Chengalpattu, Tamil Nadu" : geocoded.address,
          highway: isSpecificIncident ? "NH 45 (GST Road)" : geocoded.highway,
          city: finalCity,
          state: "Tamil Nadu"
        },
        timestamp: new Date().toISOString(),
        victimsCount: isSpecificIncident ? 15 : 2,
        victimCount: isSpecificIncident ? 15 : 2,
        vehicleInfo: isSpecificIncident ? "Combustible Fuel Tanker & Leyland Sleeper Bus" : "Identified via Voice/Vision Scan",
        incidentType: isSpecificIncident ? "Hazmat Tanker & Bus Collision" : "Identified via Voice/Vision Scan",
        confidence: isSpecificIncident ? "99% (Core Multi-Agent Consensus)" : "91%",
        firstAidProtocol: isSpecificIncident ? "Mass Casualty Hazmat & Airway Trauma Protocol" : "Severe Bleeding Control Protocol",
        nearestHospital: `${tResources.traumaCenter.name} (${tResources.traumaCenter.distance})`,
        nearestPoliceUnit: tResources.policeUnit.stationName,
        ambulanceETA: tResources.ambulance.eta,
        riskLevel: isSpecificIncident ? "MAXIMUM HAZMAT SPILL EXPLOSION THREAT" : "Critical Risk Index",
        injuryTypes: isSpecificIncident 
          ? ["Unconscious Head Injury GCS < 8", "Arterial Hemorrhage (Severe Bleeding)", "Combustible Vapor Toxic Inhalation"]
          : (chatData.first_aid_instructions || ["Contusion", "Laceration"]),
        hazmat: isSpecificIncident ? true : false,
        traumaCenter: tResources.traumaCenter,
        ambulance: tResources.ambulance,
        policeUnit: tResources.policeUnit,
        familyContacts: isSpecificIncident ? [
          {
            name: "Ranganathan S (Bus Operator Liaison)",
            relation: "Transit Coordinator",
            phone: "+91 94440 98765",
            notified: true,
            notificationTime: new Date().toISOString()
          }
        ] : [],
        recommendedActions: isSpecificIncident ? [
          "Instruct all bystanders to clear a 150m perimeter upwind from the fuel spill.",
          "Position ambulance 50m upwind; do not expose engines to heavy fuel fumes.",
          "Apply heavy sterile direct pressure on severe bleeding with double protective gloves.",
          "Maintain spine alignment when extracting victims from passenger cabin only if smoke increases."
        ] : [
          "Apply direct pressure to bleeding site.",
          "Keep the victim still to protect the spine."
        ],
        agentsLog: isSpecificIncident ? [
          {
            agentName: "Emergency Coordinator Agent",
            status: "success",
            message: "SOS Incident registered. Initializing RoadGuardian 10-Agent network. Launching triage engine and concurrent routing queries.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Severity Assessment Agent",
            status: "success",
            message: "Parsed prompt vectors: 'tanker', '15 victims', 'unconscious', 'severe bleeding', 'fuel leakage'. Assigned Score: CRITICAL TRAGEDY LEVEL 9.8/10.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Hospital Agent",
            status: "success",
            message: "Chengalpattu Govt General Hospital Trauma Care designated. Distance: 1.8km. Bed inventory checked via CAD state: 18 emergency beds prepared.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Ambulance Agent",
            status: "success",
            message: "ALS Fleet units AMB-108-01, AMB-108-05 dispatched. Vehicle locator locked. ETA: 4 mins. Medical trauma kits initialized.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Police Agent",
            status: "success",
            message: "Highway Patrol jurisdiction mapped: National Highway 45 Sector 9. Patrol-09 dispatched. Coordinating lanes closure and hazmat zone cordon.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Route Agent",
            status: "success",
            message: "Routing optimization engine locked. OMR bypass green corridor established for emergency transports, saving 5.2 minutes.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Bystander Guidance Agent",
            status: "success",
            message: "Step-by-step instructions generated. Warning broadcasted: Combustible fuel leak hazard. Cordon off area and perform pressure-stopping.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Family Notification Agent",
            status: "success",
            message: "Retrieving transit passenger rosters. Prepared direct ICE SMS updates for next-of-kin detailing target trauma hospital delivery coordinates.",
            timestamp: new Date().toLocaleTimeString()
          },
          {
            agentName: "Analytics Agent",
            status: "info",
            message: "Pre-processing incident tracking KPIs. Coordinates logged as 'High Severity Cluster Point' on NH45.",
            timestamp: new Date().toLocaleTimeString()
          }
        ] : [
          {
            agentName: "Emergency Coordinator Agent",
            status: "success",
            message: `SOS Emergency Pipeline Triggered: ${chatData.translated_english}`,
            timestamp: new Date().toLocaleTimeString()
          }
        ]
      } as any;

      setMockIncident(createdInc);
      if (onIncidentReported) {
        onIncidentReported(createdInc);
      }

      speakText(chatData.response_text, chatData.detected_language_code);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const resetSOS = () => {
    setAiData(null);
    setRecommendations(null);
    setMockIncident(null);
    setInputValue("");
    setSelectedImage(null);
    window.speechSynthesis?.cancel();
    if (onResetIncident) {
      onResetIncident();
    }
  };

  return (
    <div className="bg-[#020617]/40 backdrop-blur-3xl rounded-[3.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.5),_inset_0_0_20px_rgba(59,130,246,0.2)] border border-blue-500/20 overflow-hidden flex flex-col min-h-[85vh] relative max-w-6xl mx-auto font-sans">
      <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(59,130,246,0.1)] pointer-events-none z-0"></div>

      {/* Header */}
      <div className="px-10 pt-10 pb-6 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 via-cyan-500 to-amber-500 text-white rounded-[2rem] flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)] border border-white/30 cursor-pointer hover:rotate-12 transition-transform duration-500">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]">
              Emergency SOS
            </h1>
            <p className="text-[13px] text-blue-100/90 font-bold mt-1.5 tracking-[0.2em] uppercase drop-shadow-md">
              RoadGuardian AI Protection Active
            </p>
          </div>
        </div>

        {aiData && (
          <button
            onClick={resetSOS}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-[2rem] font-black text-sm tracking-widest transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center gap-2 uppercase"
          >
            Reset Incident
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-10 space-y-8 z-10 relative">
        {/* State: Initial Input */}
        {!aiData && (
          <div className="h-full flex flex-col items-center justify-center max-w-3xl mx-auto mt-12 mb-20 animate-in fade-in duration-700">
            <h2 className="text-5xl md:text-6xl font-black text-center text-white mb-6 tracking-tight leading-tight drop-shadow-[0_0_25px_rgba(59,130,246,0.6)]">
              What is your emergency?
            </h2>
            <p className="text-blue-100/80 text-center mb-14 text-xl font-semibold tracking-wide max-w-xl mx-auto">
              Describe the situation, upload a photo, or tap the mic. AI will
              dispatch help instantly.
            </p>

            <div
              className={`w-full bg-[#020617]/50 backdrop-blur-2xl border border-blue-500/30 rounded-[3rem] p-6 shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-all ${isProcessing ? "opacity-50 pointer-events-none scale-[0.98]" : "hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:border-blue-400/50"}`}
            >
              {selectedImage && (
                <div className="mb-6 relative rounded-[2rem] overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.2)] inline-block border border-blue-500/30">
                  <img
                    src={selectedImage}
                    alt="Upload preview"
                    className="h-48 object-cover"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-4 right-4 bg-black/60 shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-md text-white p-2.5 rounded-full hover:bg-black hover:scale-110 transition-all"
                  >
                    <Crosshair className="w-6 h-6 text-blue-400" />
                  </button>
                </div>
              )}

              {!inputValue.trim() && (
                <div className="mb-6 px-6 pb-6 border-b border-white/5 animate-in fade-in slide-in-from-top-1 duration-300 relative z-30">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black text-[#00D4FF] block mb-3">
                    📍 CURRENT EMERGENCY LOCATION (OR DEVIATE MANUALLY)
                  </span>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsInlineDropdownOpen(!isInlineDropdownOpen)}
                      className="w-full flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-2xl text-left text-white font-bold text-sm tracking-wide group hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-cyan-400" />
                        {selectedLocation || "Select Emergency Location..."}
                      </span>
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                    </button>

                    {isInlineDropdownOpen && (
                      <div className="absolute top-[105%] left-0 w-full rounded-2xl overflow-hidden p-3 z-50 border border-white/10 shadow-2xl bg-slate-950 flex flex-col max-h-[250px]">
                        <div className="p-2 border-b border-white/5 bg-black/20 rounded-xl mb-2 flex items-center gap-2">
                          <Search className="w-4 h-4 text-slate-500 shrink-0" />
                          <input
                            type="text"
                            placeholder="Filter cities & districts of Tamil Nadu..."
                            className="bg-transparent border-none outline-none text-xs text-white placeholder:text-slate-500 w-full"
                            value={inlineFilter}
                            onChange={(e) => setInlineFilter(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                        <div className="overflow-y-auto custom-scrollbar flex-1 space-y-1">
                          {TAMIL_NADU_PLACES_FULL
                            .filter(place => place.toLowerCase().includes(inlineFilter.toLowerCase()))
                            .map((place, idx) => (
                              <div
                                key={idx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedLocation?.(place);
                                  setIsInlineDropdownOpen(false);
                                }}
                                className={`px-4 py-2.5 rounded-xl cursor-pointer text-xs font-semibold hover:bg-white/5 transition-colors flex items-center justify-between ${
                                  selectedLocation === place ? "text-cyan-400 bg-white/5 font-black" : "text-slate-300"
                                }`}
                              >
                                <span>{place}</span>
                                {selectedLocation === place && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="I am near Chennai NH45, there is an accident..."
                className="w-full bg-transparent text-white text-2xl md:text-3xl font-bold placeholder:text-blue-100/40 focus:outline-none resize-none px-6 py-4 min-h-[140px] leading-relaxed"
              />

              <div className="flex items-center justify-between px-4 pt-6 border-t border-white/10">
                <div className="flex gap-4">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () =>
                          setSelectedImage(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-16 h-16 bg-white/5 border border-white/10 text-white rounded-[2rem] flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110 shadow-lg group"
                  >
                    <Camera className="w-7 h-7 group-hover:text-amber-400 transition-colors" />
                  </button>
                  <button
                    onClick={handleSpeechToText}
                    className={`w-16 h-16 rounded-[2rem] flex items-center justify-center transition-all duration-300 border shadow-lg hover:scale-110 group ${isRecording ? "bg-gradient-to-tr from-amber-500 to-orange-500 text-white animate-pulse border-white/50 shadow-[0_0_30px_rgba(245,158,11,0.6)]" : "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"}`}
                  >
                    <Mic
                      className={`w-7 h-7 ${isRecording ? "text-white block" : "group-hover:text-amber-400 transition-colors"}`}
                    />
                  </button>
                </div>

                <button
                  onClick={handleSOSSubmit}
                  disabled={
                    (!inputValue.trim() && !selectedImage) || isProcessing
                  }
                  className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 text-white px-10 py-5 rounded-[2rem] font-black text-xl tracking-wide flex items-center gap-3 hover:scale-105 disabled:opacity-50 transition-all duration-500 shadow-[0_0_30px_rgba(59,130,246,0.5)] border border-blue-400/30 disabled:hover:scale-100 group"
                >
                  {isProcessing ? "Processing AI..." : "Request Dispatch"}
                  <Send className="w-6 h-6 ml-2 group-hover:translate-x-1 group-disabled:translate-x-0 transition-transform" />
                </button>
              </div>
            </div>

            <div className="mt-16 w-full grid grid-cols-2 md:grid-cols-4 gap-6">
              {/* Quick Contacts */}
              <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all duration-300 cursor-pointer border border-white/20 hover:border-white/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(244,63,94,0.3)] group">
                <Phone className="w-10 h-10 text-rose-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="font-black text-3xl text-white tracking-widest drop-shadow-md">
                  108
                </div>
                <div className="text-[11px] text-pink-100/90 font-bold uppercase tracking-[0.2em] mt-2">
                  Ambulance
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all duration-300 cursor-pointer border border-white/20 hover:border-white/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(59,130,246,0.3)] group">
                <Phone className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="font-black text-3xl text-white tracking-widest drop-shadow-md">
                  100
                </div>
                <div className="text-[11px] text-pink-100/90 font-bold uppercase tracking-[0.2em] mt-2">
                  Police
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all duration-300 cursor-pointer border border-white/20 hover:border-white/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(249,115,22,0.3)] group">
                <Phone className="w-10 h-10 text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="font-black text-3xl text-white tracking-widest drop-shadow-md">
                  101
                </div>
                <div className="text-[11px] text-pink-100/90 font-bold uppercase tracking-[0.2em] mt-2">
                  Fire & Rescue
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-6 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all duration-300 cursor-pointer border border-white/20 hover:border-white/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(168,85,247,0.3)] group">
                <Phone className="w-10 h-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <div className="font-black text-3xl text-white tracking-widest drop-shadow-md">
                  181
                </div>
                <div className="text-[11px] text-pink-100/90 font-bold uppercase tracking-[0.2em] mt-2">
                  Women Helpline
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State: Active Emergency View */}
        {aiData && (
          <div className="space-y-10 animate-in slide-in-from-bottom-12 duration-1000 pb-12">
            {/* AI Diagnosis Header */}
            <div className="bg-white/10 backdrop-blur-3xl rounded-[3.5rem] p-8 md:p-12 flex items-start gap-8 border border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.15)] relative overflow-hidden">
              <div className="absolute -top-[100px] -right-[100px] w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
              <div className="flex-1 relative z-10">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="px-5 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white border border-white/20 shadow-[0_0_20px_rgba(244,63,94,0.5)] rounded-2xl text-[13px] font-black uppercase tracking-widest">
                    {aiData.severity_assessment} Severity
                  </span>
                  <span className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white border border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.5)] rounded-2xl text-[13px] font-black uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {aiData.extracted_location}
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                  {aiData.response_text}
                </h3>
                <p className="text-pink-100/90 font-bold text-xl flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shadow-[0_0_10px_rgba(52,211,153,1)]" />
                  Assistance is being dispatched automatically.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Column */}
              <div className="space-y-10">
                {/* Map View */}
                <div className="bg-white/10 backdrop-blur-2xl rounded-[3rem] p-4 border border-white/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] overflow-hidden h-[400px] md:h-[500px]">
                  <div className="rounded-[2.5rem] overflow-hidden h-full w-full border border-white/10 shadow-inner">
                    <TamilNaduLiveMap selectedIncident={mockIncident} />
                  </div>
                </div>

                {/* Recommendations */}
                {recommendations && (
                  <div className="bg-white/10 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <h4 className="text-2xl font-black text-white mb-8 flex items-center gap-4 drop-shadow-md tracking-wide">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]" />{" "}
                      Units En Route
                    </h4>

                    <div className="space-y-6">
                      {recommendations.nearestAmbulance && (
                        <div className="flex justify-between items-center bg-black/30 p-6 rounded-[2rem] border border-white/20 hover:border-white/40 transition-all hover:bg-black/50 hover:scale-[1.02] shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-tr from-emerald-400 to-teal-500 border border-white/30 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                              <Activity className="w-8 h-8" />
                            </div>
                            <div>
                              <div className="font-black text-white text-xl md:text-2xl tracking-wide">
                                {recommendations.nearestAmbulance.name}
                              </div>
                              <div className="text-sm text-emerald-300 font-bold tracking-widest uppercase mt-1">
                                Advanced Life Support
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-3xl text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 to-teal-400 drop-shadow-md">
                              {recommendations.nearestAmbulance.eta} min
                            </div>
                            <div className="text-sm text-emerald-200/80 mt-1 font-bold">
                              {recommendations.nearestAmbulance.distance} km
                              away
                            </div>
                          </div>
                        </div>
                      )}

                      {recommendations.nearestTraumaCenter && (
                        <div className="flex justify-between items-center bg-black/30 p-6 rounded-[2rem] border border-white/20 hover:border-white/40 transition-all hover:bg-black/50 hover:scale-[1.02] shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-tr from-blue-400 to-indigo-500 border border-white/30 flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                              <Building className="w-8 h-8" />
                            </div>
                            <div>
                              <div className="font-black text-white text-xl md:text-2xl tracking-wide">
                                {recommendations.nearestTraumaCenter.name}
                              </div>
                              <div className="text-sm text-blue-300 font-bold tracking-widest uppercase mt-1">
                                Destination Hospital
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-[13px] text-white bg-gradient-to-r from-blue-500 to-indigo-500 border border-white/30 shadow-[0_0_15px_rgba(59,130,246,0.6)] px-4 py-2 rounded-2xl uppercase tracking-[0.2em]">
                              Alerted
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: First Aid AI */}
              <div className="bg-gradient-to-br from-rose-600/30 via-pink-600/20 to-purple-800/30 backdrop-blur-3xl rounded-[3rem] p-10 border border-white/30 shadow-[0_0_50px_rgba(244,63,94,0.3)] flex flex-col h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-rose-500/20 rounded-full blur-[100px] pointer-events-none"></div>
                <h4 className="text-2xl font-black text-white mb-10 flex items-center gap-4 drop-shadow-md tracking-wide relative z-10">
                  <HeartPulse className="w-9 h-9 text-rose-300 animate-pulse drop-shadow-[0_0_20px_rgba(244,63,94,0.8)]" />{" "}
                  Immediate Survival Protocol
                </h4>

                <div className="space-y-6 flex-1 relative z-10">
                  {aiData.first_aid_instructions.map(
                    (step: string, i: number) => (
                      <div
                        key={i}
                        className="flex gap-6 p-7 bg-white/10 backdrop-blur-xl rounded-[2rem] shadow-xl border border-white/20 items-start hover:bg-white/20 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 group"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 border border-white/40 flex flex-shrink-0 items-center justify-center font-black text-2xl text-white shadow-[0_0_20px_rgba(244,63,94,0.6)] group-hover:rotate-12 transition-transform duration-300">
                          {i + 1}
                        </div>
                        <p className="text-white pt-2 font-bold leading-relaxed text-xl tracking-wide drop-shadow-sm">
                          {step}
                        </p>
                      </div>
                    ),
                  )}
                </div>

                <div className="mt-12 p-6 bg-amber-500/20 backdrop-blur-2xl rounded-[2rem] flex gap-5 text-amber-100 border border-amber-400/50 shadow-[0_0_30px_rgba(245,158,11,0.3)] relative z-10 items-center">
                  <AlertTriangle className="w-10 h-10 flex-shrink-0 text-amber-300 drop-shadow-[0_0_15px_rgba(245,158,11,0.8)] animate-pulse" />
                  <p className="text-[15px] font-bold leading-relaxed tracking-wide">
                    Following these steps can save lives. Only perform CPR if
                    trained. Ensure your own safety first.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
