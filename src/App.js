
import React, { useState, useEffect } from "react";
import "./App.css";
import {
  getPages,
  getDocuments,
} from "./Services/wpApi";


const categories = [
  "Fire Safety",
  "Life-Saving Appliances",
];



const fireSafetyItems = [
   
{
  id: 1,
  title: "Fire detection and alarm panel",
  description: "Check that the fire detection panel is operational and free of faults.",
  type: "Daily",

  solasReference: "SOLAS Chapter II-2, Regulation 7",

  regPartAUnder500: "REG Yacht Code Part A, Section 14A.7",
  regPartA500Plus: "REG Yacht Code Part A, Section 14B.16",
  regPartB: "REG Yacht Code Part B, Section 6.5",

  legacyCodeReference: "LY2 – applicable fire detection provisions of the vessel's certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Sections 7.2 and 7.3",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.3.1 – Fixed Fire Detection and Alarm Systems. Requirements depend on the yacht's GT, navigation notation and installed power.",
  applicability: "Conditional – verify the vessel's applicable code, approved fire safety arrangements and certification.",

  frequencyNote: "Daily operational check. Statutory testing and servicing according to applicable requirements and approved maintenance procedures."
},

  
{
  id: 2,
  title: "Fire doors",
  description: "Check fire doors, frames, seals and closing mechanisms. Verify that doors close correctly and that hold-back and remote-release arrangements operate as approved.",
  type: "Daily",

  solasReference: "SOLAS Chapter II-2, Regulation 9",

  regPartAUnder500: "REG Yacht Code Part A, Section 14A.2 – Structure and fire integrity of openings.",
  regPartA500Plus: "REG Yacht Code Part A, Sections 14B.6, 14B.7 and 14B.8.",
  regPartB: "REG Yacht Code Part B, Section 6.7 – Containment of Fire.",

  legacyCodeReference: "LY2 – Sections 14A.2 or 14B.2, depending on GT and certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 7.3.3 – centralised remote closing and fire door position indication.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 11.5.2.4 and 11.5.10.1 (for yachts ≥ 500 GT) – Fire-rated doors, certification, approved fittings and closing arrangements.",

  applicability: "Conditional – inspect doors and closing arrangements required by the vessel's approved fire protection plan.",

  frequencyNote: "Daily visual and operational checks. Functional testing and servicing according to the approved maintenance schedule."
},

   
{
  id: 3,
  title: "Fire extinguishers",
  description: "Check portable fire extinguishers for accessibility, correct location, visible condition, safety seals, pressure indication where fitted, identification, service labels and readiness for immediate use.",
  type: "Daily",

  solasReference: "SOLAS Chapter II-2, Regulations 10.3 and 14.2; applicable Fire Safety Systems Code, Chapter 4.",

  regPartAUnder500: "REG Yacht Code Part A, Sections 15A.1, 15A.6 and 15A.7 – portable extinguishers in accommodation, service and machinery spaces.",

  regPartA500Plus: "REG Yacht Code Part A, Section 15B.1 – compliance with SOLAS Chapter II-2, Regulation 10, as applicable to the vessel.",

  regPartB: "REG Yacht Code Part B, Section 6.8(30)–(36) – portable fire extinguishers.",

  legacyCodeReference: "LY2 – applicable Chapter 15A or 15B fire-appliance provisions, according to GT and certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 7.1.1, together with SOLAS Chapter II-2, Regulation 10.3 and the applicable Fire Safety Systems Code provisions.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.4.2.4 (yachts < 500 GT) – Portable fire extinguishers and minimum quantities by location; Section 11.4.2.5 (yachts ≥ 500 GT) – SOLAS Chapter II-2, Regulation 10.",

  applicability: "Conditional – verify required type, quantity, capacity and location against the vessel's approved fire safety arrangements and applicable certification.",

  frequencyNote: "Daily visual readiness check. Detailed examination, servicing and maintenance according to SOLAS requirements, applicable code and approved maintenance schedule."
},

  
{
  id: 4,
  title: "Escape routes",
  description: "Check that escape routes, stairways, ladders, corridors and emergency exits are clear, accessible, properly marked and adequately illuminated. Verify that doors and escape hatches can be opened as required.",
  type: "Daily",

  solasReference: "SOLAS Chapter II-2, Regulation 13 – Means of Escape.",

  regPartAUnder500: "REG Yacht Code Part A, Section 14A.3 – Means of Escape.",

  regPartA500Plus: "REG Yacht Code Part A, Section 14B.12 – Means of Escape.",

  regPartB: "REG Yacht Code Part B, Section 6.11 – Means of Escape.",

  legacyCodeReference: "LY2 – Sections 14A.3 or 14B.2.12, depending on GT and certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 11.1.4 – Means of Escape.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 11.1.4 and 13.3.3 – Means of Escape and Access/Escape Arrangements.",

  applicability: "Applicable to the vessel's approved escape arrangements. Verify the required number, location and configuration of escape routes against the approved plans and applicable code.",

  frequencyNote: "Daily visual inspection. Functional checks, emergency lighting tests and drill-related verification according to the approved maintenance and drill schedules."
},

{
  id: 5,
  title: "Fire hydrants and hoses",
  description: "Inspect fire hydrants, fire hoses, couplings, nozzles and connections. Check accessibility, visible condition, hose integrity, nozzle operation, correct stowage and readiness for firefighting.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter II-2, Regulation 10.2 – Water supply systems, fire mains, hydrants and hoses.",

  regPartAUnder500: "REG Yacht Code Part A, Sections 15A.4 – Fire Main and Hydrants, and 15A.5 – Fire Hoses.",

  regPartA500Plus: "REG Yacht Code Part A, Section 15B.1 and applicable SOLAS Chapter II-2, Regulation 10 provisions.",

  regPartB: "REG Yacht Code Part B, Section 6.8(20)–(28) – Fire Pumps, Fire Hoses, Hydrants and Nozzles.",

  legacyCodeReference: "LY2 – Sections 15A.2.3 and 15A.2.4 for vessels below 500 GT; verify the applicable Chapter 15B provisions for larger vessels and the certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 7.1.1 and applicable SOLAS Chapter II-2, Regulation 10 provisions.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 11.4.2.1–11.4.2.2 and 11.4.3.4–11.4.3.7 (yachts < 500 GT); Section 11.4.2.5 (yachts ≥ 500 GT) – Main and emergency fire pumps, fire hydrants, fire hoses, nozzles and alternative fire main water supply.",

  applicability: "Conditional – verify the required fire pumps, fire main, hydrants, hoses and nozzles against the vessel's approved fire safety arrangements and applicable certification.",

  frequencyNote: "Comprehensive visual and operational inspection. Pressure testing, hose testing and servicing according to the applicable requirements and approved maintenance schedule."
},


{
  id: 6,
  title: "Fixed fire-extinguishing systems",
  description: "Inspect all installed fixed fire-extinguishing systems protecting machinery spaces and other designated areas. Check the extinguishing-medium quantity or pressure, cylinders and pipework, release controls, alarms, safety interlocks, ventilation and fuel shutdown arrangements, warning notices, access to controls and service records. Verify that the system is ready for operation and has not been isolated or disabled.",
  type: "Comprehensive",
  solasReference: "SOLAS Chapter II-2, Regulation 10.4 – Fixed fire-extinguishing systems; Fire Safety Systems Code, as applicable.",
  regPartAUnder500: "REG Yacht Code Part A, Section 15A.7 – Fire Extinguishing in Machinery Spaces.",
  regPartA500Plus: "REG Yacht Code Part A, Section 15B.1 – SOLAS Chapter II-2, Regulation 10, as applicable.",
  regPartB: "REG Yacht Code Part B, Section 6.8(37)–(50) – Fixed fire-extinguishing systems and machinery-space protection.",
  legacyCodeReference: "LY2 – Verify the applicable fire-appliance and machinery-space provisions in the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code – Section 7, Fire Protection, Detection and Extinction; verify the applicable SOLAS and approved-vessel provisions.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.4.2.3 (yachts < 500 GT) – Fixed fire-extinguishing system in Category A machinery spaces; Section 11.4.2.5 (yachts ≥ 500 GT) – SOLAS Chapter II-2, Regulation 10, as applicable.",

  applicability: "Conditional – inspect each fixed system actually required or approved for the vessel, including machinery spaces, paint or flammable-liquid lockers, garages and galley equipment where fitted.",
  frequencyNote: "Comprehensive inspection according to the approved maintenance plan. Servicing, weighing, pressure testing and functional testing must be performed at the intervals specified by the applicable regulations, system manufacturer and approved maintenance procedures."
}

,
{
  id: 7,
  title: "Firefighter equipment",
  description: "Inspect all required firefighter outfits and associated equipment. Check protective clothing, helmets, gloves, boots, safety lamps, axes, breathing apparatus, face masks, air-cylinder pressure, hoses and connections. Verify that equipment is complete, serviceable, correctly stored, readily accessible and clearly marked. Check spare cylinders or charging arrangements, inspection dates and service records.",
  type: "Comprehensive",
  solasReference: "SOLAS Chapter II-2, Regulation 10.10 – Fire-fighter's outfits; Fire Safety Systems Code, Chapter 3.",
  regPartAUnder500: "REG Yacht Code Part A, Table 15A.1, Item 8 – two fireman's outfits, each including approved breathing apparatus.",
  regPartA500Plus: "REG Yacht Code Part A, Section 15B.1 – SOLAS Chapter II-2, Regulation 10, as applicable.",
  regPartB: "REG Yacht Code Part B, Section 6.8(58)–(64) – Fire-Fighter's Outfits.",
  legacyCodeReference: "LY2 – Verify the applicable firefighter outfit and breathing apparatus requirements in the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code – verify the applicable firefighter outfit and breathing apparatus requirements against the approved vessel arrangements and applicable SOLAS provisions.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.4.2.7 – Two fireman's outfits, including Type Approved and Certified breathing apparatus sets with a spare charge.",

  applicability: "Conditional – verify the required number, type and location of outfits against the vessel's applicable code, approved fire safety plans and certification.",
  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule. Breathing apparatus examinations, cylinder testing, servicing and recharging arrangements must follow applicable requirements and manufacturer instructions."
}

,
{
  id: 8,
  title: "Fire control plans",
  description: "Inspect the approved fire control plans displayed onboard. Verify that plans are legible, correctly positioned, protected and reflect the vessel's current layout and fire safety arrangements. Check that control stations, fire divisions, fire detection and alarm systems, fixed and portable extinguishing equipment, firefighter outfits, escape routes, flammable-liquid storage and emergency shutdown controls are correctly indicated. Verify that all copies are updated and that a duplicate set is available in the designated weather-tight enclosure.",
  type: "Comprehensive",
  solasReference: "SOLAS Chapter II-2, Regulation 15.2.4 – Fire control plans and fire safety operational booklets.",
  regPartAUnder500: "REG Yacht Code Part A, Section 14.5 – Fire Control Plan(s).",
  regPartA500Plus: "REG Yacht Code Part A, Section 14.5 – Fire Control Plan(s).",
  regPartB: "REG Yacht Code Part B, Section 6.17 – Fire Control Plans.",
  legacyCodeReference: "LY2 – Verify the fire control plan requirements in the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Section 11.1.3.1 – Fire Control Plans.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.1.3.1 – Approved Fire Control Plans, permanently exhibited, kept up to date and with a duplicate copy stored in a marked weather-tight enclosure.",
  applicability: "Applicable – verify the approved plans and required duplicate copies against the vessel's certified code and approved arrangements.",
  frequencyNote: "Comprehensive inspection and whenever alterations are made to the vessel's layout, fire protection, detection, extinction or emergency arrangements. Update all copies without delay after approved changes."
}

  ,
{
  id: 9,
  title: "Ventilation shutdowns",
  description: "Inspect emergency ventilation shutdown arrangements serving machinery spaces, galleys and other designated fire-risk spaces. Verify that ventilation fans can be stopped from the required remote positions and that main air inlets and outlets can be closed from outside the spaces served. Inspect fire dampers, remote operating controls, identification labels and position indicators. Check that controls are accessible, clearly marked and not obstructed. Verify that shutdown arrangements operate as shown on the approved fire control plans.",
  type: "Comprehensive",
  solasReference: "SOLAS Chapter II-2, Regulations 5.2.1 and 9, as applicable to ventilation systems, fire dampers and their controls.",
  regPartAUnder500: "REG Yacht Code Part A, Section 14A.4(9)–(10) – Fire dampers; verify fan stopping and closing arrangements under the applicable ventilation provisions.",
  regPartA500Plus: "REG Yacht Code Part A, Section 14B.15 – Ventilation Systems, including fire dampers and remote closing arrangements.",
  regPartB: "REG Yacht Code Part B, Sections 6.6(5)–(7) and 6.7(55)–(71) – Smoke release, ventilation systems and fire dampers.",
  legacyCodeReference: "LY2 – Verify the applicable ventilation fan stopping, closing and fire damper provisions in the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code – Verify the applicable ventilation shutdown and fire damper provisions against the approved vessel arrangements and applicable SOLAS requirements.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 11.2.6.1 and 11.2.6.2 – Remote stopping of machinery-space and galley ventilation fans, ventilation ducts, fire dampers and galley exhaust fire protection.",applicability: "Conditional – inspect the shutdown and closing arrangements required by the vessel's approved ventilation and fire safety design.",
  frequencyNote: "Comprehensive functional inspection according to the approved maintenance schedule. Test remote fan stops, dampers and closing devices under controlled conditions, with machinery and ventilation operating safely."
}

  ,
{
  id: 10,
  title: "Fire main isolation arrangements",
  description: "Inspect fire main isolation and sectional valves, including valves separating the machinery-space fire main from the remainder of the system. Check that valves are accessible, correctly identified, clearly marked, free from damage and corrosion, and capable of being operated. Verify that isolation of the machinery-space section does not prevent the remaining hydrants from receiving water from the alternative or emergency fire pump. Check valve positions, securing arrangements and relevant system diagrams.",
  type: "Comprehensive",
  solasReference: "SOLAS Chapter II-2, Regulation 10.2.1.4 – Isolating valves and emergency fire pump arrangements, as applicable.",
  regPartAUnder500: "REG Yacht Code Part A, Section 15A.4(4) – Isolation of the fire main within the machinery space.",
  regPartA500Plus: "SOLAS Chapter II-2, Regulation 10.2.1.4 – Isolating valves and emergency fire pump arrangements.",
  regPartB: "REG Yacht Code Part B, Section 6.8(6)(a)–(b) – Isolating valves and alternative fire main water supply.",
  legacyCodeReference: "LY2 – Section 15A.2.3.4 for applicable vessels below 500 GT; verify the requirements of the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code – Verify the applicable fire main isolation provisions against SOLAS Chapter II-2, Regulation 10.2.1.4 and the approved vessel arrangements.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 11.4.3.8 – Fire main isolation valve, operable from outside the engine room, and connection of main and emergency fire pumps to the fire main.",
  applicability: "Conditional – verify the isolation valves and alternative water supply arrangements required by the vessel's approved fire main design and applicable certification.",
  frequencyNote: "Comprehensive visual and operational inspection according to the approved maintenance schedule. Functional testing must be coordinated with the Chief Engineer to maintain firefighting readiness."
}

];
const lifeSavingItems = [
  {
  id: "lsa-1",
  title: "Lifejackets and personal flotation equipment",
  description: "Check condition, accessibility, identification, lights, whistles and correct stowage of lifejackets.",
  type: "Daily",

  solasReference: "SOLAS Chapter III, Regulation 7.2; International LSA Code, Section 2.2.",

  regPartAUnder500: "REG Yacht Code Part A, Section 13.5 – Lifejackets. Verify requirements against the applicable edition and approved LSA plan.",

  regPartA500Plus: "REG Yacht Code Part A, Section 13.5 – Lifejackets. Verify requirements against the applicable edition and approved LSA plan.",

  regPartB: "REG Yacht Code Part B, Section 7.10 – Personal Life-Saving Appliances.",

  legacyCodeReference: "LY2, Section 13 – Life-Saving Appliances, particularly Section 13.2.4 – Lifejackets. Verify against the vessel's certified edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Section 8 – Life-Saving Appliances and Arrangements; applicable SOLAS Chapter III requirements.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5, Life-Saving Appliances table, and Note 9 – Lifejackets.",
  applicability: "Verify the required number, type and sizes of lifejackets against the vessel's certified persons-on-board capacity, approved LSA plan, operating area and applicable code.",

  frequencyNote: "Daily visual readiness check. Detailed inspections, servicing and testing according to applicable requirements and manufacturer instructions."
},
{
  id: "lsa-2",
  title: "Lifebuoys and associated equipment",
  description: "Check lifebuoys, lights, smoke signals, buoyant lifelines and quick-release arrangements.",
  type: "Daily",

  solasReference: "SOLAS Chapter III, Regulation 7.1 – Lifebuoys.",

  regPartAUnder500: "REG Yacht Code Part A, Chapter 13, Table 13.1 – Lifebuoy quantities and equipment. Stowage and attachments: SOLAS Chapter III, Regulation 7.1.",

  regPartA500Plus: "REG Yacht Code Part A, Chapter 13, Table 13.1 – Lifebuoy quantities and equipment. Stowage and attachments: SOLAS Chapter III, Regulation 7.1.",

  regPartB: "REG Yacht Code Part B, Section 7.10 – Personal Life-Saving Appliances.",

  legacyCodeReference: "LY2, Section 13.3 – Lifebuoys. Verify against the vessel's certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 8 – Life-Saving Appliances and Arrangements; SOLAS Chapter III, Regulation 7.1.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5, Life-Saving Appliances table, and Note 4 – Lifebuoys.",

  applicability: "Verify the required number, type, location, lights, smoke signals and buoyant lines against the vessel's length, certified persons-on-board capacity, approved LSA plan and applicable code.",

  frequencyNote: "Daily visual inspection. Detailed examination, testing and servicing according to the approved maintenance schedule and manufacturer instructions."
},
 {
  id: "lsa-3",
  title: "Liferafts – external condition and accessibility",
  description: "Check liferaft containers, securing arrangements, hydrostatic release units, painters, accessibility, launching instructions and float-free arrangements.",
  type: "Daily",

  solasReference: "SOLAS Chapter III, Regulations 13, 20 and 31, as applicable; International LSA Code, Chapter IV.",

  regPartAUnder500: "REG Yacht Code Part A, Chapter 13.3(1)–(10) – Liferafts: emergency packs, stowage, launching, capacity, painters, float-free arrangements and HRUs.",

regPartA500Plus: "REG Yacht Code Part A, Chapter 13.3(1)–(10) – Liferafts: emergency packs, stowage, launching, capacity, painters, float-free arrangements and HRUs. Additional provisions apply to vessels of 500 GT and over.",

  regPartB: "REG Yacht Code Part B, Sections 7.3(1)–(5), 7.5 and 7.8 – Liferaft stowage, painter attachment, float-free arrangements, launching, Marine Evacuation Systems and embarkation arrangements, as applicable.",

  legacyCodeReference: "LY2, Section 13.2.2 – Liferafts. Verify stowage, launching, float-free arrangements and emergency pack against the vessel's certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 8 – Life-Saving Appliances and Arrangements; applicable SOLAS Chapter III requirements.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 10.2.4, 10.2.5 and 10.2.6; Section 10.5.1, Note 1 – Liferafts.",

  applicability: "Conditional – verify liferaft type, number, capacity, location, servicing, HRUs and launching arrangements against the yacht's certified persons-on-board capacity, navigation notation, approved LSA plan and applicable code.",

  frequencyNote: "Daily visual inspection of external condition, accessibility and securing arrangements. Detailed servicing and examination according to applicable requirements, manufacturer instructions and approved maintenance schedule."
},
  {
  id: "lsa-4",
  title: "Rescue boat and launching area readiness",
  description: "Check rescue boat readiness, securing arrangements, visible condition, accessibility, launching appliance, embarkation area and clear launching arrangements.",
  type: "Daily",

  solasReference: "SOLAS Chapter III, Regulations 14, 17 and 20, as applicable; International LSA Code, Chapters V and VI.",

  regPartAUnder500: "REG Yacht Code Part A, Sections 13.4(1) and 13.4(3) – General rescue boat requirements and specific provisions for vessels under 500 GT.",

regPartA500Plus: "REG Yacht Code Part A, Sections 13.4(1) and 13.4(2) – General rescue boat requirements and specific provisions for vessels of 500 GT and over.",

  regPartB: "REG Yacht Code Part B, Sections 7.7 and 7.8 – Rescue boat embarkation, launching, recovery and survival craft arrangements.",

  legacyCodeReference: "LY2, Section 13.2.3 – Rescue Boats and Recovery of Persons from the Sea. Verify the applicable requirements against the vessel's certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 8.2 – Survival Craft and Rescue Boats; Section 8.4 – specific equivalency for launching appliances of certain lightweight rescue boats. SOLAS Chapter III requirements apply as specified by the PYC.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 10.4.1–10.4.13, 10.4.22 and 10.4.25–10.4.26 – Launching appliances, readiness, accessibility and rescue boat arrangements.",

  applicability: "Conditional – verify whether a rescue boat or approved alternative is required by the vessel's length, GT, passenger capacity, operating category and certified arrangements. Check the approved LSA plan.",

  frequencyNote: "Daily visual readiness check. Confirm the boat is accessible, secured correctly, free from visible damage and ready for launching within the applicable required time. Detailed functional testing and servicing according to the approved maintenance schedule."
},
{
  id: "lsa-5",
  title: "Liferafts – detailed inspection and servicing records",
  description: "Inspect liferaft servicing certificates, expiry dates, approved servicing station details, HRUs, painters, weak links, emergency packs, container condition and correct reinstallation after servicing.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter III, Regulations 20.8 and 20.9 – Operational readiness, maintenance and servicing of life-saving appliances; International LSA Code, Chapter IV.",

  regPartAUnder500: "REG Yacht Code Part A, Section 13.3(1)–(10) – Liferaft emergency packs, approval, stowage, painter attachment, capacity, launching, float-free arrangements and hydrostatic release units.",

  regPartA500Plus: "REG Yacht Code Part A, Section 13.3(1)–(10) – Liferaft emergency packs, approval, stowage, painter attachment, capacity, launching, float-free arrangements and hydrostatic release units. Additional float-free requirements apply to vessels of 500 GT and over.",
  regPartB: "REG Yacht Code Part B, Section 7 and Annex I, Section I1(1)–(4), I1(7)–(10) and I1(13) – Operational readiness, weekly and monthly inspections, liferaft servicing, approved servicing stations and hydrostatic release units.",
  legacyCodeReference: "LY2, Section 13.2.2 and applicable Section 13 maintenance provisions – Liferaft stowage, approval, float-free arrangements and servicing. Verify against the vessel's certified edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 8 – Life-Saving Appliances and Arrangements; applicable SOLAS Chapter III maintenance and servicing requirements.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 10.2.1–10.2.5 and 10.5.1, Note 1 – Liferaft servicing, certificates, HRUs, painters, weak links, emergency packs and stowage.",

  applicability: "Applicable to liferafts carried onboard. Verify servicing intervals, approved service station, liferaft type, emergency pack, HRU service life and certification against the applicable code, manufacturer's instructions and vessel's approved LSA plan.",

  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule. Verify servicing certificates and expiry dates, inspect external containers regularly and ensure servicing is completed within the applicable approved intervals."
},
  
 
{
  id: "lsa-6",
  title: "Rescue boats and launching appliances",
  description: "Inspect the rescue boat, launching appliance, davit or crane, winch, falls, hooks, power supply, embarkation and recovery arrangements. Verify certificates, inspection records and readiness for operation.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter III, Regulations 14, 17, 17-1 and 20, as applicable; International LSA Code, Chapter V – Rescue Boats and Chapter VI – Launching and Embarkation Appliances.",
  regPartAUnder500: "REG Yacht Code Part A, Section 13.4(1) and 13.4(3) – General rescue boat requirements and specific provisions for vessels under 500 GT.",
  regPartA500Plus: "REG Yacht Code Part A, Section 13.4(1) and 13.4(2) – General rescue boat requirements and specific provisions for vessels of 500 GT and over.",

  regPartB: "REG Yacht Code Part B, Sections 7.6, 7.7 and 7.8 – Survival craft launching and recovery, rescue boat embarkation, launching and recovery arrangements, recovery time, stretcher handling and dedicated launching appliances.",
  legacyCodeReference: "LY2, Section 13.2.3 – Rescue Boats and Recovery of Persons from the Sea. Verify launching appliance, recovery and equipment requirements against the vessel's certified LY2 edition.",

  maltaPycReference: "Malta Passenger Yacht Code, Section 8.2 – Survival Craft and Rescue Boats; Section 8.4 – specific equivalency for launching appliances of certain lightweight rescue boats. SOLAS Chapter III, Regulation 21 applies as specified by the PYC.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Sections 10.4.1–10.4.5 and 10.4.9–10.4.26 – Launching appliance approval, proof and dynamic load testing, emergency power, annual servicing, falls renewal, maintenance records, rescue boat readiness, recovery arrangements and inspection requirements.",
  applicability: "Conditional – verify whether a rescue boat, certified tender or approved alternative is required by the vessel's applicable code, GT, passenger capacity, navigation notation and flag requirements. Check the approved LSA plan and equipment certificates.",

  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule, manufacturer's instructions and applicable code. Verify annual inspections and load tests where required, certificates, wire fall renewal dates, emergency power and operational readiness."
},

{
  id: "lsa-7",
  title: "Immersion suits and thermal protective aids",
  description: "Inspect immersion suits and thermal protective aids for condition, correct sizes, accessibility, identification, retro-reflective tape, seals, zips, gloves, boots, whistles, lights and storage bags. Verify quantities and thermal protection against the approved LSA plan and operating area.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter III, Regulations 7.3, 20.7 and 22.4 or 32.3, as applicable to the vessel; International LSA Code, Sections 2.3 – Immersion Suits, 2.4 – Anti-Exposure Suits and 2.5 – Thermal Protective Aids.",
  regPartAUnder500: "REG Yacht Code Part A, Section 13.6(1)–(4) – Immersion suits per person, rescue boat crew and watchkeeper requirements, protection for children and infants, warm-climate exemptions and insulated suits for cold-water operations.",

  regPartA500Plus: "REG Yacht Code Part A, Section 13.6(1)–(4) – Immersion suits per person, rescue boat crew and watchkeeper requirements, protection for children and infants, warm-climate exemptions and insulated suits for cold-water operations.",
  regPartB: "REG Yacht Code Part B, Section 7.10(12)–(15) – Immersion suits and anti-exposure suits for rescue boat crews and marine evacuation system parties; additional immersion suit requirements for yachts without lifeboats; PY-2 exemption and warm-climate provisions.",

  legacyCodeReference: "LY2, Section 13.2.5 – Immersion Suits. Verify required quantities, insulation type and warm-water exemptions against the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Section 8.1.1 – Applicable SOLAS requirements for passenger ships, including the relevant immersion suit and thermal protective aid provisions.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5, Note 6 – Thermal Protective Aids and Note 7 – Immersion Suits. Verify required quantities, warm-water and summer-only operational limitations, exemptions and applicable Technical Notice SLS.8.",

  applicability: "Conditional – verify required quantities, insulation type and carriage requirements against vessel GT, certified persons onboard, rescue boat crew, lifeboat arrangements, navigation area and expected sea temperature. Warm-water exemptions require the applicable Administration's acceptance.",

  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule and manufacturer's instructions. Check suit condition, zips, seals, gloves, boots, lights, whistles, storage bags and service or replacement dates where applicable."
  },


{
  id: "lsa-8",
  title: "EPIRBs, SARTs and survival craft communication equipment",
  description: "Inspect EPIRBs, radar SARTs or AIS-SARTs and portable survival craft two-way VHF radios. Verify approval, identification, registration, battery expiry dates, HRU expiry, float-free arrangements, self-test results, accessibility, stowage, chargers and maintenance records.",
  type: "Comprehensive",

 solasReference: "SOLAS Chapter III, Regulations 6.2 and 6.3 – Two-way VHF radiotelephone apparatus and search-and-rescue locating devices; Regulation 20 – Operational readiness, maintenance and inspections. SOLAS Chapter IV, Regulation 7 – Radio equipment, including EPIRB requirements; applicable GMDSS requirements for survival craft communication equipment. International LSA Code, Sections 2.5 and 2.6, as applicable.",
  regPartAUnder500: "REG Yacht Code Part A, Sections 13.8 – EPIRB and 13.9 – Radar Transponders (SART). Verify applicable carriage, installation, registration, float-free arrangements and accessibility requirements.",

  regPartA500Plus: "REG Yacht Code Part A, Sections 13.8 – EPIRB and 13.9 – Radar Transponders (SART). Verify applicable carriage, installation, registration, float-free arrangements and accessibility requirements.",

 regPartB: "REG Yacht Code Part B, Sections 7.9(1)–(2) and 8.1(1) – Two-way VHF radiotelephone apparatus, search-and-rescue locating devices (radar SART or AIS-SART), and applicable SOLAS Chapter IV and COMSAR/Circ.32 requirements, including EPIRB and GMDSS arrangements.",
  legacyCodeReference: "LY2 (2005), Section 13.2.7 – EPIRB: accessibility, float-free arrangements, registration, annual testing and servicing; Section 13.2.8 – Radar Transponders (SART): accessible stowage and survival craft mounting; Table 1 – Two-way radiotelephone sets and required quantities. Verify against the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Sections 8.3.3 and 9.2.1–9.2.7 – Additional communication and detectability equipment, EPIRBs, 9 GHz SARTs or AIS-SARTs, GMDSS portable VHF, Aero VHF and satellite telephone requirements.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5, Note 5 – EPIRB and SART: accessible installation, float-free or manual release arrangements, EPIRB programming and registration with the Administration. Survival craft communication equipment is subject to applicable SOLAS and GMDSS requirements.",
  applicability: "Verify equipment type, quantity, approval, registration, installation and battery or HRU expiry against the vessel's GT, navigation area, GMDSS sea area, certified persons onboard, applicable yacht code and approved safety plans. Distinguish radar SART from AIS-SART and EPIRB from AIS-EPIRB.",

  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule, manufacturer's instructions and applicable SOLAS requirements. Check expiry dates, registration details, self-test records, float-free arrangements, antenna condition, radio battery condition and servicing certificates."
},

 
{
  id: "lsa-9",
  title: "Pyrotechnics and line-throwing appliances",
  description: "Inspect rocket parachute flares, hand flares, buoyant smoke signals and line-throwing appliances where carried. Check approved type, quantity, identification, expiry dates, packaging, storage conditions, accessibility and manufacturer instructions. Verify line-throwing rockets, charges and lines are complete and serviceable.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter III, Regulation 6.3 – Distress flares; Regulation 18 – Line-throwing appliances; Regulation 20 – Operational readiness, maintenance and inspections; Regulation 34 – Life-saving appliances and arrangements to comply with the LSA Code. International LSA Code, Sections 3.1 – Rocket Parachute Flares, 3.2 – Hand Flares, 3.3 – Buoyant Smoke Signals and Chapter VII, Section 7.1 – Line-Throwing Appliances.",
  regPartAUnder500: "REG Yacht Code Part A, Chapter 13, Table 13.1 – Rocket parachute flares: 6; line-throwing appliances: 1 set comprising 4 lines and 4 charges. Verify the applicable vessel category and approved LSA plan.",
  regPartA500Plus: "REG Yacht Code Part A, Chapter 13, Table 13.1 – Rocket parachute flares: 12; line-throwing appliances: 1 set comprising 4 lines and 4 charges. Verify the applicable vessel category and approved LSA plan.",
  regPartB: "REG Yacht Code Part B, Sections 7.9(3) – Distress Flares: minimum 12 rocket parachute flares complying with LSA Code Section 3.1, stowed on or near the navigation bridge; and 7.16(1) – Line-throwing appliance complying with LSA Code Section 7.1.",
  legacyCodeReference: "LY2 (2005), Section 13.1.1 and Table 1 – Life-Saving Appliances: rocket parachute flares (6 for Short Range and 24m+ categories; 12 for yachts of 500 GT and above and yachts of 85m and above); one set of line-throwing appliances comprising 4 lines and 4 charges. Verify against the vessel's certified LY2 edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Section 8.1.1 – General Requirements: compliance with SOLAS Chapter III except where otherwise provided by the PYC. Applicable International LSA Code requirements: Chapter III, Sections 3.1, 3.2 and 3.3 – Visual Signals; Chapter VII, Section 7.1 – Line-Throwing Appliances.",
  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5 – Life-Saving Appliances table: yachts under 500 GT – 6 parachute flares, 6 red hand-held flares, 2 buoyant smoke signals and 2 line-throwing appliances; yachts of 500 GT and above – 12 parachute flares, 12 red hand-held flares, 2 buoyant smoke signals and 4 line-throwing appliances. Verify applicable notes and approved LSA arrangements.",
  applicability: "Verify required types and quantities against the vessel's applicable yacht code, GT, certified persons onboard, navigation area, approved LSA plan and Administration requirements. Check expiry dates and ensure pyrotechnics are approved for marine use.",

  frequencyNote: "Comprehensive inspection according to the approved maintenance schedule and manufacturer instructions. Check expiry dates, packaging, corrosion, moisture damage, storage arrangements, accessibility, line-throwing charges and replacement records. Do not test or discharge pyrotechnics during routine inspection."
},

  
{
  id: "lsa-10",
  title: "Muster lists, safety instructions and life-saving appliance plans",
  description: "Verify that current muster lists, emergency instructions, life-saving appliance plans, safety posters and onboard training manuals are available, correctly displayed and consistent with the yacht's approved arrangements. Check muster stations, emergency duties, alarm signals, abandonment procedures, lifejacket instructions and crew familiarisation records.",
  type: "Comprehensive",

  solasReference: "SOLAS Chapter III, Regulation 8 – Muster List and Emergency Instructions; Regulation 9 – Operating Instructions; Regulation 20 – Operational Readiness, Maintenance and Inspections; Regulation 34 – Compliance with the LSA Code; Regulation 35 – Training Manual and Onboard Training Aids; Regulation 36 – Instructions for Onboard Maintenance; Regulation 37 – Muster List and Emergency Instructions.",

  regPartAUnder500: "REG Yacht Code Part A, Chapter 13, Section 13.1 and Table 13.1 – Required survival craft operating instructions, posters and signs, training manual and instructions for onboard maintenance. Verify muster list and emergency instruction requirements against applicable Flag Administration requirements.",

  regPartA500Plus: "REG Yacht Code Part A, Chapter 13, Section 13.1 and Table 13.1 – Required survival craft operating instructions, posters and signs, training manual and instructions for onboard maintenance. Verify muster list and emergency instruction requirements against applicable Flag Administration requirements.",
  regPartB: "REG Yacht Code Part B (July 2024), Chapter 7: Section 7.11 – Muster List and Emergency Instructions; Section 7.12 – Operating Instructions; Section 7.14 – Survival Craft Muster Stations and Embarkation Arrangements; Section 7.17 and Annex C – Emergency Training and Drills; Section 7.18 – Frequency of Drills and Involvement of Crew and Passengers.",
  legacyCodeReference: "LY2 (2005), Table 1 – Life-Saving Appliances: posters and signs showing survival craft and equipment operating instructions, training manual, instructions for onboard maintenance and life-saving signals/rescue poster. Sections 13.2.9 – General Alarm, 13.2.10 – Lighting at muster and embarkation stations, and 13.2.11 – Life-Saving Signals and Rescue Poster. Verify muster list requirements against applicable SOLAS provisions and the vessel's certified edition.",
  maltaPycReference: "Malta Passenger Yacht Code, Section 8.1.1 – General Requirements: compliance with applicable SOLAS Chapter III requirements, except where otherwise provided by the PYC. Refer to SOLAS III/8, III/9, III/35 and III/36, as applicable.",

  maltaCycReference: "Malta Commercial Yacht Code 2025, Section 10.5 – Life-Saving Appliances table; Section 10.7 – Duties, Musters and Briefing; Section 10.8 – Onboard Training and Instructions; Section 10.10 – Emergency Instructions and Muster Lists. Verify display locations, emergency duties, muster stations, lifejacket instructions and training arrangements.",
  applicability: "Verify requirements against the vessel's flag, applicable yacht code, certified persons onboard, approved safety plans and applicable SOLAS requirements. Ensure documents reflect the actual vessel layout, equipment and crew responsibilities.",

  frequencyNote: "Comprehensive inspection at scheduled intervals and whenever crew, vessel arrangements, equipment or emergency procedures change. Verify document revisions, display locations, crew familiarisation, training records and consistency with approved plans."
},

];


function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedVesselId, setSelectedVesselId] = useState("");
  const [isVesselDropdownOpen, setIsVesselDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [checklistType, setChecklistType] = useState("Daily");
  const [isInspectionDropdownOpen, setIsInspectionDropdownOpen] = useState(false);
  const [answers, setAnswers] = useState({});
  const [comments, setComments] = useState({});
  const [safetyPages, setSafetyPages] = useState([]);
  const [resourceSearch, setResourceSearch] = useState("");
 const [safetyDocuments, setSafetyDocuments] = useState([]);
 useEffect(() => {
  const loadSafetyResources = async () => {
    const [pages, documents] = await Promise.all([
      getPages(),
      getDocuments(),
    ]);

    setSafetyPages(
  pages.filter((page) =>
    page.slug === "fire-safety-procedures"
  )
);
    const safetyKeywords = [
  "safety",
  "solas",
  "fire",
  "life-saving",
  "lifesaving",
  "emergency",
  "muster",
  "navigation",
  "pollution",
  "gmdss",
  "ism",
  "isps",
  "yacht",
  "vessel",
  "rescue",
  "survival",
  "security",
  "medical",
  "first aid",
  "life_saving",
  "signal",
  "signals",
  "placard",
];

const relevantDocuments = documents.filter((document) => {
  const searchableText = [
    document.slug,
    document.title?.rendered,
    document.alt_text,
    document.caption?.rendered,
    document.description?.rendered,
  ]
    .join(" ")
    .toLowerCase();

  return (
    document.mime_type === "application/pdf" &&
    safetyKeywords.some((keyword) =>
      searchableText.includes(keyword)
    )
  );
});

setSafetyDocuments(relevantDocuments);
  };

  loadSafetyResources();
}, []);
  const [loadedStorageKey, setLoadedStorageKey] = useState(null);
  const [vessels, setVessels] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("ship-safety-vessels")) || [];
  } catch {
    return [];
  }
});
const [selectedInspectionRecord, setSelectedInspectionRecord] = useState(null);

const [inspectionRecords, setInspectionRecords] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("ship-safety-inspection-records")
    ) || [];
  } catch {
    return [];
  }
});

const [vesselForm, setVesselForm] = useState({
  name: "",
  imo: "",
  flag: "",
  port: "",
  gt: "",
  loa: "",
  year: "",
  classification: "",
  yachtCode: "",
  complianceCode: "",
  passengerCapacity: "",
  codeEdition: "",
});
const [editingVesselId, setEditingVesselId] = useState(null);

useEffect(() => {
  localStorage.setItem("ship-safety-vessels", JSON.stringify(vessels));
}, [vessels]);
 const storageKey = selectedCategory && selectedVesselId
  ? `ship-safety-${selectedVesselId}-${selectedCategory}-${checklistType}`
  : null;
 const selectedVessel = vessels.find(
  (vessel) => String(vessel.id) === String(selectedVesselId)
);

const complianceCode = selectedVessel?.complianceCode || "";

const vesselGT = Number(selectedVessel?.gt || 0);

const selectedRegulatoryReference = (item) => {
  switch (complianceCode) {
    case "REG Part A":
      return vesselGT < 500
        ? item.regPartAUnder500
        : item.regPartA500Plus;

    case "REG Part B":
      return item.regPartB;

    case "LY2 (Legacy)":
      return item.legacyCodeReference;

    case "Malta Passenger Yacht Code":
      return item.maltaPycReference;
    case "Malta Commercial Yacht Code 2025":
      return item.maltaCycReference;
    default:
      return "Select a valid vessel compliance profile.";
  }
};

// Load inspection data for the selected vessel
// Load inspection data for the selected vessel
useEffect(() => {
  if (!storageKey) {
    setAnswers({});
    setComments({});
    setLoadedStorageKey(null);
    return;
  }

  try {
    const savedData = JSON.parse(
      localStorage.getItem(storageKey) || "{}"
    );

    setAnswers(savedData.answers || {});
    setComments(savedData.comments || {});
    setLoadedStorageKey(storageKey);
  } catch (error) {
    console.error("Could not load inspection data:", error);
    setAnswers({});
    setComments({});
    setLoadedStorageKey(storageKey);
  }
}, [storageKey]);

// Save inspection data automatically

useEffect(() => {
  if (!storageKey || loadedStorageKey !== storageKey) return;

  localStorage.setItem(
    storageKey,
    JSON.stringify({ answers, comments })
  );
}, [storageKey, loadedStorageKey, answers, comments]);
useEffect(() => {
  localStorage.setItem(
    "ship-safety-inspection-records",
    JSON.stringify(inspectionRecords)
  );
}, [inspectionRecords]);
function editVessel(vessel) {
  setVesselForm({
    name: vessel.name || "",
    imo: vessel.imo || "",
    flag: vessel.flag || "",
    port: vessel.port || "",
    gt: vessel.gt || "",
    loa: vessel.loa || "",
    year: vessel.year || "",
    classification: vessel.classification || "",
    yachtCode: vessel.yachtCode || "",
  });

  setEditingVesselId(vessel.id);
}


function deleteVessel(id) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this vessel?"
  );

  if (confirmed) {
    setVessels((previous) =>
      previous.filter((vessel) => vessel.id !== id)
    );

    if (editingVesselId === id) {
      resetVesselForm();
    }
  }
}

// Save inspection data automatically
useEffect(() => {
  if (!storageKey || loadedStorageKey !== storageKey) return;

  localStorage.setItem(
    storageKey,
    JSON.stringify({ answers, comments })
  );
}, [storageKey, loadedStorageKey, answers, comments]);

 

 const menuItems = [
  "Dashboard",
  "Vessel Management",
  "Daily Checklists",
  "Comprehensive Checklists",
  "Inspection Records",
  "Deficiencies",
  "Reports",
  "Safety Resources",
];

const visibleItems =
  selectedCategory === "Fire Safety"
    ? fireSafetyItems.filter(
        (item) => item.type === checklistType
      )
    : selectedCategory === "Life-Saving Appliances"
    ? lifeSavingItems.filter(
        (item) => item.type === checklistType
      )
    : [];

const completedCount = visibleItems.filter(
  (item) => answers[item.id]
).length;

  const failedCount = visibleItems.filter(
    (item) => answers[item.id] === "FAIL"
  ).length;

  const progress =
    visibleItems.length === 0
      ? 0
      : Math.round((completedCount / visibleItems.length) * 100);
    function completeInspection() {
  if (!selectedVessel) {
    alert("Please select a vessel before completing the inspection.");
    return;
  }

  if (visibleItems.length === 0) {
    alert("There are no inspection items to complete.");
    return;
  }

  if (completedCount !== visibleItems.length) {
    alert("Please answer every checklist item before completing the inspection.");
    return;
  }

  const record = {
    id: Date.now().toString(),
    vesselId: selectedVessel.id,
    vesselName: selectedVessel.name,
    category: selectedCategory,
    inspectionType: checklistType,
    date: new Date().toISOString(),
    answers: { ...answers },
    comments: { ...comments },
    totalItems: visibleItems.length,
    passCount: visibleItems.filter(
      (item) => answers[item.id] === "PASS"
    ).length,
    failCount: visibleItems.filter(
      (item) => answers[item.id] === "FAIL"
    ).length,
    naCount: visibleItems.filter(
      (item) => answers[item.id] === "N/A"
    ).length,
  };

  setInspectionRecords((previous) => [...previous, record]);

  alert("Inspection completed and saved successfully.");

  setActivePage("Inspection Records");
  setSelectedCategory(null);
}
  function openChecklist(category, type) {
    setSelectedCategory(category);
    setChecklistType(type);
    setAnswers({});
    setComments({});
    setActivePage("Checklist");
  }

  function updateAnswer(id, value) {
    setAnswers((previous) => ({
      ...previous,
      [id]: value,
    }));
  }

  function updateComment(id, value) {
    setComments((previous) => ({
      ...previous,
      [id]: value,
    }));
  }

function handleVesselChange(event) {
  const { name, value } = event.target;
  setVesselForm((previous) => ({ ...previous, [name]: value }));
}

function saveVessel(event) {
  event.preventDefault();

  if (!vesselForm.name.trim()) {
    alert("Please enter a vessel name.");
    return;
  }

  if (editingVesselId) {
    setVessels((previous) =>
      previous.map((vessel) =>
        vessel.id === editingVesselId
          ? { ...vessel, ...vesselForm }
          : vessel
      )
    );
  } else {
    const newVessel = {
      ...vesselForm,
      id: Date.now().toString(),
    };

    setVessels((previous) => [...previous, newVessel]);
  }

  resetVesselForm();
}

function resetVesselForm() {
  setVesselForm({
    name: "",
    imo: "",
    flag: "",
    port: "",
    gt: "",
    loa: "",
    year: "",
    classification: "",
    yachtCode: "",
    complianceCode: "",
    passengerCapacity: "",
    codeEdition: "",
  });

  setEditingVesselId(null);
}


  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">SS</div>
          <div>
            <h2>SHIP SAFETY</h2>
            <span>INSPECTION SYSTEM</span>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={`menu-item ${
                activePage === item ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item);
                setSelectedCategory(null);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span>YACHT SAFETY MANAGEMENT</span>
          <small>Version 1.0</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-label">
              VESSEL SAFETY MANAGEMENT
            </span>
            <h1>{selectedCategory || activePage}</h1>
          </div>
          <div className="user-profile">
           <div className="user-avatar">⚓</div>
            <span>Chief Officer / Captain</span>
          </div>
        </header>
        {vessels.length > 0 && (
  <div className="vessel-selector">
    <label htmlFor="selectedVessel">Current Vessel</label>
    <div className="custom-inspection-dropdown">
  <button
    type="button"
    className="inspection-dropdown-button"
    onClick={() =>
      setIsVesselDropdownOpen(!isVesselDropdownOpen)
    }
  >
    {vessels.find((vessel) => vessel.id === selectedVesselId)?.name ||
      "Select a vessel"}
    <span>▼</span>
  </button>

  {isVesselDropdownOpen && (
    <div className="inspection-dropdown-options">
      <button
        type="button"
        onClick={() => {
          setSelectedVesselId("");
          setIsVesselDropdownOpen(false);
        }}
      >
        Select a vessel
      </button>

      {vessels.map((vessel) => (
        <button
          key={vessel.id}
          type="button"
          onClick={() => {
            setSelectedVesselId(vessel.id);
            setIsVesselDropdownOpen(false);
          }}
        >
          {vessel.name}
        </button>
      ))}
    </div>
  )}
</div>
  </div>
)}
      

        {activePage === "Vessel Management" && (
  <section className="content">
    <div className="welcome">
      <span className="eyebrow">FLEET MANAGEMENT</span>
      <h2>Vessel Management</h2>
      <p>Add and manage your yachts.</p>
    </div>

    <div className="vessel-form">
      <h3>{editingVesselId ? "Edit Vessel" : "Add New Vessel"}</h3>

      <form onSubmit={saveVessel}>
        {[
  ["name", "Vessel Name"],
  ["imo", "IMO Number"],
  ["flag", "Flag State"],
  ["port", "Port of Registry"],
  ["gt", "Gross Tonnage (GT)"],
  ["loa", "Length Overall (LOA)"],
  ["year", "Year Built"],
  ["classification", "Classification Society"],
  ["yachtCode", "Applicable Yacht Code"],
].map(([field, label]) => (
  <div className="vessel-field" key={field}>
    <label>{label}</label>
    <input
      name={field}
      value={vesselForm[field]}
      onChange={handleVesselChange}
      placeholder={label}
    />
  </div>
))}

<div className="vessel-field">
  <label>Compliance Code</label>
  <select
    name="complianceCode"
    value={vesselForm.complianceCode}
    onChange={handleVesselChange}
  >
    <option value="">Select Compliance Code</option>
    <option value="REG Part A">REG Yacht Code – Part A</option>
    <option value="REG Part B">REG Yacht Code – Part B</option>
    <option value="LY2">LY2 (Legacy)</option>
    <option value="Malta PYC">Malta Passenger Yacht Code</option>
    <option value="Malta Commercial Yacht Code 2025">
     Malta Commercial Yacht Code 2025 (CYC)
    </option>
    </select>
</div>

<div className="vessel-field">
  <label>Maximum Certified Passenger Capacity</label>
  <input
    type="number"
    name="passengerCapacity"
    value={vesselForm.passengerCapacity}
    onChange={handleVesselChange}
    placeholder="Maximum number of passengers"
    min="0"
  />
</div>

<div className="vessel-field">
  <label>Applicable Code Edition / Certification Year</label>
  <input
    name="codeEdition"
    value={vesselForm.codeEdition}
    onChange={handleVesselChange}
    placeholder="e.g. 2024 Edition / 2022 Certification"
  />
</div>

        <div className="vessel-actions">
          <button type="submit">
            {editingVesselId ? "Update Vessel" : "Save Vessel"}
          </button>

          {editingVesselId && (
            <button type="button" onClick={resetVesselForm}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>

    <div className="vessel-list">
      <h3>Registered Vessels ({vessels.length})</h3>

      {vessels.length === 0 ? (
        <p>No vessels registered yet.</p>
      ) : (
        vessels.map((vessel) => (
<div className="vessel-card" key={vessel.id}>
  <div>
    <h3>{vessel.name}</h3>
    <p>IMO: {vessel.imo || "Not specified"}</p>
    <p>Flag: {vessel.flag || "Not specified"}</p>
    <p>GT: {vessel.gt || "Not specified"}</p>
    <p>Compliance Code: {vessel.complianceCode || "Not specified"}</p>
    <p>
      Maximum Passengers: {vessel.passengerCapacity || "Not specified"}
    </p>
    <p>
      Code Edition / Certification Year: {vessel.codeEdition || "Not specified"}
    </p>
  </div>

  <div className="vessel-actions">
    <button onClick={() => editVessel(vessel)}>
      Edit
    </button>
    <button onClick={() => deleteVessel(vessel.id)}>
      Delete
    </button>
  </div>
</div>
        ))
      )}
    </div>
  </section>
)}



        {activePage === "Dashboard" && (
          <section className="content">
            <div className="welcome">
              <div>
                <span className="eyebrow">WELCOME ABOARD</span>
                <h2>Safety Inspection Dashboard</h2>
                <p>
                  Manage onboard safety inspections and monitor
                  vessel safety compliance.
                </p>
              </div>
              <div className="welcome-symbol">
  <span className="welcome-anchor">⚓</span>
  <span className="welcome-text">YACHT SAFETY</span>
</div>
            </div>

           <div className="stats-grid">
  <div className="stat-card">
    <span>Inspections</span>
    <strong>0</strong>
    <small>Total completed</small>
  </div>

  <div className="stat-card">
    <span>Outstanding Deficiencies</span>
    <strong>0</strong>
    <small>Awaiting corrective action</small>
  </div>

  <div className="stat-card">
    <span>Checklist Categories</span>
    <strong>8</strong>
    <small>Safety categories</small>
  </div>
</div>

            <div className="section-heading">
              <h2>Safety Inspection Categories</h2>
              <p>Select a category to start an inspection.</p>
            </div>

            <div className="category-grid">
              {categories.map((category, index) => (
                <div className="category-card" key={category}>
                  <span className="category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{category}</h3>
                  <button
                    className="open-category"
                    onClick={() => openChecklist(category, "Daily")}
                  >
                    Start inspection →
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {(activePage === "Daily Checklists" ||
          activePage === "Comprehensive Checklists") && (
          <section className="content">
            <div className="section-heading">
              <h2>{activePage}</h2>
              <p>Select a safety category to begin.</p>
            </div>

            <div className="category-grid">
              {categories.map((category, index) => (
                <div className="category-card" key={category}>
                  <span className="category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{category}</h3>
                  <button
                    className="open-category"
                    onClick={() =>
                      openChecklist(
                        category,
                        activePage === "Daily Checklists"
                          ? "Daily"
                          : "Comprehensive"
                      )
                    }
                  >
                    Open checklist →
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
{activePage === "Safety Resources" && (
  <section className="content">
    <div className="section-heading">
      <h2>Safety Resources</h2>
      <p>
        Access yacht safety procedures, maritime guidance
        and reference documents.
      </p>
    </div>

    <div className="section-heading">
      <h2>Safety Procedures and Guidance</h2>
  <div className="resource-search">
  <span className="search-icon">⌕</span>

  <input
    type="text"
    placeholder="Search safety procedures and documents..."
    value={resourceSearch}
    onChange={(e) => setResourceSearch(e.target.value)}
  />

  {resourceSearch && (
    <button
      type="button"
      className="clear-search"
      onClick={() => setResourceSearch("")}
      aria-label="Clear search"
    >
      ×
    </button>
  )}
</div>
    </div>

    {safetyPages.filter((page) =>
  page.title.rendered
    .toLowerCase()
    .includes(resourceSearch.toLowerCase())
).length === 0 ? (
  <p className="no-results">
    No matching safety procedures found.
  </p>
) : (
  <div className="resource-grid">
    {safetyPages
      .filter((page) =>
        page.title.rendered
          .toLowerCase()
          .includes(resourceSearch.toLowerCase())
      )
      .map((page) => (
        <div className="resource-card" key={page.id}>
          <div className="resource-icon">📘</div>

          <h3
            dangerouslySetInnerHTML={{
              __html: page.title.rendered,
            }}
          />

          <p>Yacht Safety Procedure</p>

          <a href={page.link} target="_blank" rel="noreferrer">
            Read Procedure →
          </a>
        </div>
      ))}
  </div>
)}

    <div className="section-heading">
      <h2>Safety Documents (PDF)</h2>
    </div>

    {safetyDocuments.filter((document) =>
  document.title.rendered
    .toLowerCase()
    .includes(resourceSearch.toLowerCase())
).length === 0 ? (
  <p className="no-results">
    No matching safety documents found.
  </p>
) : (
  <div className="resource-grid">
    {safetyDocuments
      .filter((document) =>
        document.title.rendered
          .toLowerCase()
          .includes(resourceSearch.toLowerCase())
      )
      .map((document) => (
        <div className="resource-card" key={document.id}>
          <div className="resource-icon">📄</div>

          <h3>
            {document.title.rendered
              .replace(/\s*\(\d+\)/g, "")
              .replace(/_/g, " ")
              .replace(/\.pdf$/i, "")
              .replace(/\b\w/g, (letter) => letter.toUpperCase())}
          </h3>

          <p>Yacht Safety Reference Document</p>

          <a
            href={document.source_url}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF →
          </a>
        </div>
      ))}
  </div>
)}
  </section>
)}
        {activePage === "Checklist" && (
          <section className="content">
            <button
              className="back-button"
              onClick={() => {
                setActivePage("Dashboard");
                setSelectedCategory(null);
              }}
            >
              ← Back to Dashboard
            </button>

           <div className="section-heading">
           <h2>{selectedCategory}</h2>
           <p>Safety inspection checklist</p>
           <p className="compliance-label">
            Compliance Profile: {complianceCode || "Not selected"}
           </p>
           </div>

            <div className="inspection-panel">
              <div className="custom-inspection-dropdown">
  <label>Inspection type</label>

  <button
    type="button"
    className="inspection-dropdown-button"
    onClick={() =>
      setIsInspectionDropdownOpen(!isInspectionDropdownOpen)
    }
  >
    {checklistType === "Daily"
      ? "Daily Inspection"
      : "Comprehensive Inspection"}
    <span>▼</span>
  </button>

  {isInspectionDropdownOpen && (
    <div className="inspection-dropdown-options">
      <button
        type="button"
        onClick={() => {
          setChecklistType("Daily");
          setIsInspectionDropdownOpen(false);
        }}
      >
        Daily Inspection
      </button>

      <button
        type="button"
        onClick={() => {
          setChecklistType("Comprehensive");
          setIsInspectionDropdownOpen(false);
        }}
      >
        Comprehensive Inspection
      </button>
    </div>
  )}
</div>
            

               {visibleItems.length === 0 ? (
                <div className="empty-checklist">
                  <h3>Checklist under development</h3>
                  <p>
                    We will add the inspection items for this
                    category in the next development stages.
                  </p>
                </div>
              ) : (
                <>
                  <div className="progress-section">
                    <div className="progress-info">
                      <span>Inspection progress</span>
                      <strong>{progress}%</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="inspection-summary">
                      <span>
                        Completed: {completedCount}/{visibleItems.length}
                      </span>
                      <span className="failed-summary">
                        Failed: {failedCount}
                      </span>
                    </div>
                  </div>

                  <div className="checklist-items">
                    {visibleItems.map((item, index) => (
                      <div className="checklist-item" key={item.id}>
                        <div className="item-heading">
                          <span className="item-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                          </div>
                        </div>

   <details className="regulatory-details">
  <summary>Regulatory Requirements & References</summary>
  <p>
    <strong>SOLAS Reference:</strong>{" "}
    {item.solasReference || "Not specified"}
  </p>

  <p>
  <strong>Applicable Yacht Code Reference:</strong>{" "}
  {selectedRegulatoryReference(item)}
</p>

  <p>
    <strong>Legacy LY2:</strong>{" "}
    {item.legacyCodeReference || "Not specified"}
  </p>

  <p>
    <strong>Malta PYC:</strong>{" "}
    {item.maltaPycReference || "Not specified"}
  </p>

  <p>
    <strong>Applicability:</strong>{" "}
    {item.applicability || "To be verified"}
  </p>

  <p>
    <strong>Inspection Frequency:</strong>{" "}
    {item.frequencyNote || "As per approved maintenance schedule"}
  </p>
</details>

                        <div className="answer-buttons">
                          {["PASS", "FAIL", "N/A"].map((status) => (
                            <button
                              key={status}
                              className={`answer-button ${status.toLowerCase()} ${
                                answers[item.id] === status ? "selected" : ""
                              }`}
                              onClick={() =>
                                updateAnswer(item.id, status)
                              }
                            >
                              {status}
                            </button>
                          ))}
                        </div>

                        <label
                          className="comment-label"
                          htmlFor={`comment-${item.id}`}
                        >
                          Comments / Observations
                        </label>
                        <textarea
                          id={`comment-${item.id}`}
                          value={comments[item.id] || ""}
                          onChange={(event) =>
                            updateComment(item.id, event.target.value)
                          }
                          placeholder="Enter observations or corrective action..."
                          rows="2"
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
              <button
  type="button"
  className="complete-inspection-button"
  onClick={completeInspection}
>
  Complete Inspection
</button>
            </div>
          </section>
        )}
 
{activePage === "Inspection Records" && (
  <section className="content">
    <div className="welcome">
      <div>
        <span className="eyebrow">INSPECTION HISTORY</span>
        <h2>Inspection Records</h2>
        <p>Review completed safety inspections across your fleet.</p>
      </div>
    </div>

    {inspectionRecords.length === 0 ? (
      <div className="empty-checklist">
        <h3>No completed inspections yet</h3>
        <p>Completed inspections will appear here.</p>
      </div>
    ) : (
      <div className="inspection-records-grid">
        {[...inspectionRecords].reverse().map((record) => (
          <div className="inspection-record-card" key={record.id}>
            <h3>{record.vesselName}</h3>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(record.date).toLocaleString()}
            </p>
            <p>
              <strong>Category:</strong> {record.category}
            </p>
            <p>
              <strong>Inspection:</strong> {record.inspectionType}
            </p>

            <div className="record-results">
              <span className="record-pass">PASS: {record.passCount}</span>
              <span className="record-fail">FAIL: {record.failCount}</span>
              <span className="record-na">N/A: {record.naCount}</span>
            </div>

            <p>
              <strong>Total items:</strong> {record.totalItems}
            </p>
            <button
  type="button"
  className="view-details-button"
  onClick={() => setSelectedInspectionRecord(record)}
>
  View Details
</button>
          </div>
        ))}
      </div>

    )}

    {selectedInspectionRecord && (
  <div className="inspection-details-panel">
    <div className="details-heading">
      <div>
        <span className="eyebrow">INSPECTION REPORT</span>
        <h2>{selectedInspectionRecord.vesselName}</h2>
        <p>
          {selectedInspectionRecord.category} –{" "}
          {selectedInspectionRecord.inspectionType}
        </p>
        <p>
          {new Date(selectedInspectionRecord.date).toLocaleString()}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setSelectedInspectionRecord(null)}
      >
        Close
      </button>
    </div>

    <div className="record-results">
      <span className="record-pass">
        PASS: {selectedInspectionRecord.passCount}
      </span>
      <span className="record-fail">
        FAIL: {selectedInspectionRecord.failCount}
      </span>
      <span className="record-na">
        N/A: {selectedInspectionRecord.naCount}
      </span>
    </div>

    <h3>Checklist Results</h3>


{Object.entries(selectedInspectionRecord.answers).map(
  ([itemId, status], index) => {
    const item = [
  ...fireSafetyItems,
  ...lifeSavingItems,
].find(
  (checklistItem) => String(checklistItem.id) === String(itemId)
);
    const comment =
      selectedInspectionRecord.comments?.[itemId];

    return (
      <div className="detail-result-row" key={itemId}>
        <div className="detail-result-heading">
          <span className="detail-item-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="detail-item-info">
  <strong>
    {item ? item.title : itemId}
  </strong>

  <p>
    {item?.description || "Description not available"}
  </p>
</div>

          <span
            className={`record-${
              status === "N/A" ? "na" : status.toLowerCase()
            }`}
          >
            {status}
          </span>
        </div>

        <div className="detail-result-comment">
          <span>COMMENTS / OBSERVATIONS</span>
          <p>{comment?.trim() || "No comments recorded"}</p>
        </div>
      </div>
    );
  }
)}

  </div>
)}

  </section>
)}

  {activePage !== "Dashboard" &&
  activePage !== "Inspection Records" &&
  activePage !== "Vessel Management" &&
  activePage !== "Daily Checklists" &&
  activePage !== "Comprehensive Checklists" &&
  activePage !== "Checklist" &&
  activePage !== "Safety Resources" && (
            <section className="content">
              <div className="empty-checklist">
                <h2>{activePage}</h2>
                <p>This module will be developed in a later step.</p>
              </div>
            </section>
          )}
      </main>
    </div>
  );
}

export default App;
