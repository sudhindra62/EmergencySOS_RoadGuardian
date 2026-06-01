/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Incident, BlackSpot, OfflineFirstAidTopic, TraumaCenter, AmbulanceUnit, PoliceUnit } from './types';

export const INITIAL_TRAUMA_CENTERS: TraumaCenter[] = [
  {
    name: "Sri Ramachandra Hospital (Level 1 Trauma Care)",
    distance: "3.2 km",
    contact: "+91 44 2476 8027",
    bedsAvailable: 14,
    specialty: "Neuro & Orthopedic Emergencies",
    address: "Porur, Chennai, Tamil Nadu"
  },
  {
    name: "Apollo Hospitals Emergency Center (Greams Road)",
    distance: "7.8 km",
    contact: "+91 44 2829 0200",
    bedsAvailable: 8,
    specialty: "Cardiac Care & Advanced Trauma Surgery",
    address: "Greams Road, Thousand Lights, Chennai"
  },
  {
    name: "Government General Hospital & Trauma Center",
    distance: "11.2 km",
    contact: "+91 44 2530 5000",
    bedsAvailable: 22,
    specialty: "Multi-system Trauma & Burn Ward",
    address: "Park Town, Chennai"
  },
  {
    name: "Chengalpattu Government Medical College Hospital",
    distance: "4.5 km (from South black spot)",
    contact: "+91 44 2742 6606",
    bedsAvailable: 19,
    specialty: "Emergency Surgery & Critical Care",
    address: "GST Road, Chengalpattu, Tamil Nadu"
  }
];

export const INITIAL_AMBULANCES: AmbulanceUnit[] = [
  {
    id: "AMB-108-04",
    operator: "GVK EMRI NHAI Patrol",
    contact: "108 / +91 94440 10800",
    status: "available",
    eta: "4 mins",
    type: "ALS"
  },
  {
    id: "AMB-108-11",
    operator: "Sri Ramachandra Rescue Fleet",
    contact: "+91 44 2476 8000",
    status: "available",
    eta: "7 mins",
    type: "ALS"
  },
  {
    id: "AMB-BLS-89",
    operator: "Red Cross Emergency Logistics",
    contact: "+91 44 2855 4500",
    status: "available",
    eta: "11 mins",
    type: "BLS"
  },
  {
    id: "AMB-ALS-51",
    operator: "Kanchipuram District Trauma Fleet",
    contact: "108 / +91 94440 10811",
    status: "busy",
    eta: "15 mins",
    type: "ALS"
  }
];

export const INITIAL_POLICE_UNITS: PoliceUnit[] = [
  {
    stationName: "E-4 Maduravoyal Traffic Police Station",
    contact: "+91 44 2378 1200",
    division: "Chennai Metropolitan Police (West)",
    patrolId: "POLICE-PATROL-09",
    eta: "5 mins"
  },
  {
    stationName: "Chengalpattu Highway Patrol Unit 4",
    contact: "+91 44 2742 2200",
    division: "Highway Safety Wing, Tamil Nadu Police",
    patrolId: "POLICE-PATROL-14",
    eta: "6 mins"
  },
  {
    stationName: "Kanchipuram Highway Patrol Unit 2",
    contact: "+91 44 2722 2200",
    division: "Kanchipuram Rural Circle",
    patrolId: "POLICE-PATROL-03",
    eta: "9 mins"
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: "INC-2026-642",
    timestamp: "2026-05-30T15:20:00Z",
    location: {
      lat: 13.0382,
      lng: 80.1544,
      address: "NH4 Bengaluru-Chennai Hwy near Poonamallee bypass, Chennai, Tamil Nadu",
      highway: "NH 4 (New NH 48)",
      city: "Poonamallee",
      state: "Tamil Nadu"
    },
    description: "Two-car collision on NH4. A sedan rear-ended an SUV trying to avoid a dog on the road. Bystander reports smoke from the engine of the sedan. One driver trapped.",
    severity: "Severe",
    status: "en-route",
    victimsCount: 2,
    victimCount: 2,
    incidentType: "Car Highway Collision",
    confidence: "94%",
    firstAidProtocol: "Severe Bleeding Control & Spinal Stabilization",
    nearestHospital: "Sri Ramachandra Hospital (3.2 km away)",
    nearestPoliceUnit: "Highway Patrol Patrol-09 (dispatched)",
    ambulanceETA: "4 mins",
    riskLevel: "Critical Risk Index",
    vehicleInfo: "Honda City (Sedan) & Mahindra XUV700 (SUV)",
    injuryTypes: ["Suspected femur fracture", "Minor facial lacerations"],
    hazmat: false,
    traumaCenter: INITIAL_TRAUMA_CENTERS[0],
    ambulance: INITIAL_AMBULANCES[0],
    policeUnit: INITIAL_POLICE_UNITS[0],
    familyContacts: [
      {
        name: "Srinivasan K (Spouse)",
        relation: "Spouse",
        phone: "+91 98402 12345",
        notified: true,
        notificationTime: "2026-05-30T15:23:10Z"
      }
    ],
    agentsLog: [
      {
        agentName: "Emergency Coordinator Agent",
        status: "info",
        message: "Incoming report received via bypasser voice input. Standard accident detection logic activated.",
        timestamp: "15:21:02"
      },
      {
        agentName: "Severity Analysis Agent",
        status: "working",
        message: "Parsing NLP log: 'Trapped driver, engine smoke, highway speed collision'. Set Severity Level: Severe.",
        timestamp: "15:21:15"
      },
      {
        agentName: "Hospital Discovery Agent",
        status: "success",
        message: "Sri Ramachandra Hospital Porur matched. 3.2km away. Level 1 Care, ICU Beds available: 14.",
        timestamp: "15:21:30"
      },
      {
        agentName: "Ambulance Dispatch Agent",
        status: "success",
        message: "ALS Fleet Unit AMB-108-04 dispatched from Ponnamallee toll gate. ETA: 4 mins.",
        timestamp: "15:21:42"
      },
      {
        agentName: "Police Communication Agent",
        status: "success",
        message: "Highway Patrol Patrol-09 alerted. Dispatching for traffic redirection and tow truck coordination.",
        timestamp: "15:22:01"
      },
      {
        agentName: "Family Notification Agent",
        status: "success",
        message: "Pre-alert drafted and dispatched to Srinivasan K. Notification confirmed via GSM interface: 'Alert: Srinivasan, Srinivasan's spouse is involved in an NH4 collision. Emergency team responding. Tracking link: t.ly/rgx12'.",
        timestamp: "15:23:10"
      },
      {
        agentName: "Route Optimization Agent",
        status: "success",
        message: "Generated rapid green corridor route: NH4 westbound bypass bypasses standard bottleneck at Maduravoyal. Saved 6 mins delivery time.",
        timestamp: "15:23:25"
      }
    ],
    recommendedActions: [
      "Extinguish smoke hazard using sand/fire extinguisher if safe to approach.",
      "Do NOT pull the trapped victim forcefully unless engine flame is visible.",
      "Secure double hazard markers 50m behind collision point to prevent pile-up.",
      "Check airway and ensure head tilt-chin lift mechanism if victim is unconscious."
    ]
  },
  {
    id: "INC-2026-641",
    timestamp: "2026-05-30T14:45:00Z",
    location: {
      lat: 12.6823,
      lng: 79.9818,
      address: "NH45 (GST Road) near Chengalpattu Toll Plaza, Chengalpattu, Tamil Nadu",
      highway: "NH 45 (GST Road)",
      city: "Chengalpattu",
      state: "Tamil Nadu"
    },
    description: "Motorbike skid due to sand accumulation near Chengalpattu toll plaza. Two riders thrown onto the shoulder. Bypasser states rider is head-injured but conscious. Helmet destroyed.",
    severity: "Moderate",
    status: "on-scene",
    victimsCount: 2,
    victimCount: 2,
    incidentType: "Motorcycle Road Skid",
    confidence: "90%",
    firstAidProtocol: "Cervical Spine Protection & Head Trauma Protocol",
    nearestHospital: "Chengalpattu General Hospital (4.5 km away)",
    nearestPoliceUnit: "Highway Patrol Patrol-12 (on-scene)",
    ambulanceETA: "7 mins",
    riskLevel: "Moderate Risk Index",
    vehicleInfo: "Royal Enfield Bullet (TN-19-AX-2041)",
    injuryTypes: ["Head trauma/abrasion", "Sprained ankle"],
    hazmat: false,
    traumaCenter: INITIAL_TRAUMA_CENTERS[3],
    ambulance: INITIAL_AMBULANCES[1],
    policeUnit: INITIAL_POLICE_UNITS[1],
    familyContacts: [
      {
        name: "Devaki S (Mother)",
        relation: "Mother",
        phone: "+91 94441 55667",
        notified: true,
        notificationTime: "2026-05-30T14:46:30Z"
      }
    ],
    agentsLog: [
      {
        agentName: "Emergency Coordinator Agent",
        status: "info",
        message: "Accident reported via RoadGuardian Applet. Geolocation extracted.",
        timestamp: "14:45:20"
      },
      {
        agentName: "Severity Analysis Agent",
        status: "success",
        message: "Rider conscious but head injured. Categorized as Moderate. Dispatching Level-2 standard responsive units.",
        timestamp: "14:45:41"
      },
      {
        agentName: "Hospital Discovery Agent",
        status: "success",
        message: "Chengalpattu Govt Hospital matched. 4.5km away. Specialty Emergency surgery.",
        timestamp: "14:45:50"
      },
      {
        agentName: "Ambulance Dispatch Agent",
        status: "success",
        message: "dispatched Sri Ramachandra Fleet Unit AMB-108-11. ETA 7 mins.",
        timestamp: "14:46:11"
      },
      {
        agentName: "Family Notification Agent",
        status: "success",
        message: "Automated alert SMS generated and transmitted to Devaki S.",
        timestamp: "14:46:30"
      }
    ],
    recommendedActions: [
      "Keep patient immobile. Avoid moving neck in case of cervical spine strain.",
      "Apply direct pressure to scalp bleeding via clean cloth or bandage.",
      "Soothe target and cover with thin foil to maintain stable core body temp."
    ]
  },
  {
    id: "INC-2026-640",
    timestamp: "2026-05-30T13:10:00Z",
    location: {
      lat: 12.9815,
      lng: 80.2235,
      address: "OMR Expressway opposite National research park, Chennai, Tamil Nadu",
      highway: "State Highway 49A (OMR)",
      city: "Taramani",
      state: "Tamil Nadu"
    },
    description: "Minor bicycle vs electric scooter scuffle. Small laceration on the knee, scooter rider has bruises. Both conscious, walking.",
    severity: "Minor",
    status: "resolved",
    victimsCount: 2,
    victimCount: 2,
    incidentType: "Bicycle / Scooter Incident",
    confidence: "98%",
    firstAidProtocol: "Minor Wound Cleansing Protocol",
    nearestHospital: "Voluntary Health Services Taramani (2.1 km away)",
    nearestPoliceUnit: "Taramani Traffic Police Section (notified)",
    ambulanceETA: "11 mins",
    riskLevel: "Low Risk Index",
    vehicleInfo: "Hercules Cycle & Ather 450X",
    injuryTypes: ["Minor skin abrasions"],
    hazmat: false,
    traumaCenter: INITIAL_TRAUMA_CENTERS[2],
    familyContacts: [],
    recommendedActions: [
      "Wash abrasions with clean water or saline.",
      "Apply antiseptic cream and adhesive bandage.",
      "Keep hydrated."
    ]
  }
];

export const INITIAL_BLACK_SPOTS: BlackSpot[] = [
  {
    id: "BS-GST-01",
    highway: "NH 45 (GST Road) - Paranur Toll Gate Zone",
    coordinates: { lat: 12.7123, lng: 79.9984 },
    dangerLevel: "High",
    recentAccidents: 38,
    primaryRiskFactor: "High-speed lane merging & wet surface skids near Paranur bypass",
    recommendedMeasure: "Install smart lane-merging signages and electronic rumble strips",
    weatherRisk: "Elevated risk on rainy/drizzly nights (hydroplaning)"
  },
  {
    id: "BS-NH4-02",
    highway: "NH 4 (New NH 48) - Poonamallee Junction",
    coordinates: { lat: 13.0378, lng: 80.1215 },
    dangerLevel: "High",
    recentAccidents: 42,
    primaryRiskFactor: "Pedestrian crossovers, missing streetlights, and speed violations near transit hub",
    recommendedMeasure: "Construct overhead pedestrian crossing and speed cameras",
    weatherRisk: "Dense smog reduces high-speed braking distance from 4 AM to 7 AM"
  },
  {
    id: "BS-OMR-03",
    highway: "OMR Expressway (SH-49) - Sholinganallur Intersection",
    coordinates: { lat: 12.8988, lng: 80.2281 },
    dangerLevel: "Medium",
    recentAccidents: 24,
    primaryRiskFactor: "Signal violations on the IT Expressway corridor with high motorcycle density",
    recommendedMeasure: "Deploy AI traffic signal violations cameras and enforce helmet rule patrols",
    weatherRisk: "Congestion during peak monsoon evening hours creates wet-braking scuffles"
  },
  {
    id: "BS-BYPASS-04",
    highway: "Chennai Bypass Road - Maduravoyal Cloverleaf Interchange",
    coordinates: { lat: 13.0673, lng: 80.1654 },
    dangerLevel: "High",
    recentAccidents: 51,
    primaryRiskFactor: "Overloaded trucks tip-over hazard on steep interchange curves",
    recommendedMeasure: "Implement dynamic speed advisory signs and truck tilt alert systems",
    weatherRisk: "High wind gusts on flyover increases heavy cargo drift risk"
  }
];

export const OFFLINE_FIRST_AID_TOPICS: OfflineFirstAidTopic[] = [
  {
    id: "fa-bleeding",
    title: "Severe Bleeding Control",
    description: "Immediate direct pressure protocol to stop life-threatening hemorrhaging during trauma.",
    steps: [
      "Apply firm, direct pressure on the wound using a clean cloth, bandage, or sterile dressing.",
      "If bleeding doesn't stop, apply a secondary tourniquet 2-3 inches above the wound (never on joint-points).",
      "Strictly note down the EXACT time tourniquet was applied (write on the forehead or tape on patient).",
      "Do NOT periodically loosen tourniquet as it can trigger fatal reperfusion injury or return bleeding."
    ],
    icon: "HeartPulse"
  },
  {
    id: "fa-unconscious",
    title: "Unconscious Patient (CPR)",
    description: "Airway preservation and cardiopulmonary resuscitation rules when pulse or breathing is absent.",
    steps: [
      "Check responsiveness: Shake the shoulders and ask loudly, 'Are you okay?'.",
      "Confirm breathing: Place ear near nose and look for chest rise-and-fall for 5 seconds.",
      "If not breathing, start CPR: 30 hard chest compressions (2 inches deep, tempo at 100-120bpm) followed by 2 emergency rescue breaths.",
      "If breaths are difficult, perform Continuous Chest Compressions ONLY without stopping.",
      "Place in standard 'Recovery Position' if breathing returns but still unconscious (sides-lay with top leg bent)."
    ],
    icon: "Activity"
  },
  {
    id: "fa-spine",
    title: "Spinal/Neck Stabilization",
    description: "Crucial immobilization strategies for victims thrown from bikes or crushed in cabin to prevent permanent paralysis.",
    steps: [
      "Do NOT move the patient unless there is an absolute immediate danger (vehicle on fire).",
      "Place both hands gently on either side of the patient's head to stabilize the head, neck, and shoulder alignment.",
      "Instruct helper to create makeshift collar pads (using rolled-up jackets, towels, or luggage items) on both sides of neck.",
      "If roll is mandatory (due to vomiting or breathing block), perform the synchronized 'Log Roll' keeping spine perfectly straight."
    ],
    icon: "Shield"
  },
  {
    id: "fa-fracture",
    title: "Fracture Immobilization",
    description: "Stabilizing deformed limbs and splinting compound fractures to reduce blood loss and pain.",
    steps: [
      "Prioritize stopping any bleeding around open fractures with direct sterile pressure first.",
      "Use rigid objects (sturdy sticks, rolled newspapers, wooden panels) as emergency splints.",
      "Splint must extend above and below the injured joint to arrest any pivoting movement.",
      "Secure with tie bandages, belts, or cloth strips. Do NOT tie it too tightly; keep blood flow pulse detectable in extremities."
    ],
    icon: "Bone"
  }
];
