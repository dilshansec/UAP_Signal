/**
 * ============================================================================
 * UNKNOWN-SIGNAL // EDITABLE DATASET: INCIDENT LOG
 * File: edits_incident_log.js
 * ============================================================================
 * 
 * QUICK GUIDE - HOW TO ADD A NEW INCIDENT:
 * 1. Copy the blank template below.
 * 2. Paste it anywhere inside the EDITS_INCIDENT_LOG array below.
 * 3. Fill in the details (coordinates, title, date, description).
 * 4. Put your image in 'images/incidents/' and set its path here, or use an HTTPS image URL.
 * 5. Save and commit this file to GitHub. The website updates automatically!
 * 
 * ----------------------------------------------------------------------------
 * COPY-PASTE TEMPLATE FOR NEW INCIDENT:
 * ----------------------------------------------------------------------------
 * {
 *   id: "uap-custom-01",
 *   title: "Name of Incident",
 *   date: "2026-04-15",
 *   year: 2026,
 *   location: "City, State/Region, Country",
 *   country: "USA",
 *   coords: [37.7749, -122.4194],    // [Latitude, Longitude] in decimal degrees
 *   status: "UNRESOLVED",             // "UNRESOLVED" (Orange) | "CONFIRMED" (Green) | "CLASSIFIED" (Red)
 *   type: "METALLIC DISC",            // Craft classification
 *   description: "Detailed summary of the sighting and telemetry records.",
 *   source: "Official Military Log / Radar Telemetry / Civilian Pilot",
 *   image: "images/incidents/your-image.jpg" // Local file path or HTTPS URL
 * },
 * ============================================================================
 */

const EDITS_INCIDENT_LOG = [
  {
    id: "uap-01",
    title: "Kenneth Arnold Sighting",
    name: "KENNETH ARNOLD SIGHTING",
    date: "1947-06-24",
    year: 1947,
    location: "Mount Rainier, WA, USA",
    country: "USA",
    coords: [46.8523, -121.7603],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "CRESCENT / FLYING DISCS",
    description: "Private pilot Kenneth Arnold, searching for a downed plane near Mt. Rainier, watched 9 crescent-shaped objects weave between peaks at an estimated 1,200 mph. His press interview coined the term 'flying saucer,' launching the modern UFO era.",
    source: "Project Blue Book / Civilian Pilot Witness",
    image: "images/incidents/KENNETH_ARNOLD_SIGHTING.jpg",
    images: ["images/incidents/KENNETH_ARNOLD_SIGHTING.jpg"]
  },
  {
    id: "uap-02",
    title: "Roswell Incident",
    name: "ROSWELL INCIDENT",
    date: "1947-07-07",
    year: 1947,
    location: "Roswell, NM, USA",
    country: "USA",
    coords: [33.3943, -104.5230],
    status: "CLASSIFIED",
    category: "CLASSIFIED",
    type: "METALLIC METEORITE / DISK",
    description: "Rancher Mac Brazel found strange foil-like debris near Roswell. RAAF issued a 'flying disc' press release, then retracted it within a day, calling it a weather balloon later tied to the classified Project Mogul program.",
    source: "Roswell Army Air Field (RAAF) Statement",
    image: "images/incidents/Rosswell.jpg",
    images: ["images/incidents/Rosswell.jpg"]
  },
  {
    id: "uap-03",
    title: "Mantell UFO Incident",
    name: "MANTELL UFO INCIDENT",
    date: "1948-01-07",
    year: 1948,
    location: "Franklin, KY, USA",
    country: "USA",
    coords: [36.7222, -86.5772],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "LARGE METALLIC SPHERE",
    description: "On January 7, 1948, 25-year-old Kentucky Air National Guard pilot Captain Thomas F. Mantell Jr. died in a plane crash near Franklin, Kentucky, while pursuing a large metallic unidentified flying object spotted over Fort Knox. Flying an F-51D Mustang without supplemental oxygen, Mantell continued climbing past 22,500 feet after his wingmen turned back. He likely lost consciousness from oxygen deprivation before his aircraft spiraled out of control and broke apart mid-air. The incident prompted widespread media speculation about flying saucers; U.S. Air Force investigators later concluded he had likely pursued a classified U.S. Navy Skyhook weather balloon.",
    source: "Kentucky Air National Guard Records",
    image: "images/incidents/MANTELL UFO INCIDENT.jpg",
    images: ["images/incidents/MANTELL UFO INCIDENT.jpg"]
  },
  {
    id: "uap-04",
    title: "Lubbock Lights",
    name: "LUBBOCK LIGHTS",
    date: "1951-08-25",
    year: 1951,
    location: "Lubbock, TX, USA",
    country: "USA",
    coords: [33.5779, -101.8552],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "V-SHAPED FORMATION",
    description: "Texas Tech professors and hundreds of residents watched luminous blue-green lights sweep overhead in loose V-formation at extreme speed, repeating over two weeks. A student's photos remain among the most studied UFO images on record.",
    source: "Texas Tech Science Faculty Observations",
    image: "images/incidents/LUBBOCK LIGHTS.jpg",
    images: ["images/incidents/LUBBOCK LIGHTS.jpg"]
  },
  {
    id: "uap-05",
    title: "Washington D.C. Flyover",
    name: "WASHINGTON D.C. FLYOVER",
    date: "1952-07-19",
    year: 1952,
    location: "Washington, D.C., USA",
    country: "USA",
    coords: [38.9072, -77.0369],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "MULTIPLE LUMINOUS SPHERES",
    description: "Radar at National Airport and Andrews AFB tracked unknown blips over the Capitol and White House on two straight weekends. F-94 interceptors were scrambled but reportedly couldn't catch the fast-maneuvering lights.",
    source: "CAA National Airport Radar Log & USAF Interceptors",
    image: "images/incidents/WASHINGTON D.C. FLYOVER.jpg",
    images: ["images/incidents/WASHINGTON D.C. FLYOVER.jpg"]
  },
  {
    id: "uap-13",
    title: "Westall UFO Incident",
    name: "WESTALL UFO INCIDENT",
    date: "1966-04-06",
    year: 1966,
    location: "Clayton South, Victoria, Australia",
    country: "Australia",
    coords: [-37.9400, 145.1200],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "SILVER SAUCER DISK",
    description: "Around 11:00 a.m. on April 6, 1966, more than 200 students and teachers at Westall High School in Clayton South, Victoria, reported seeing a grey, slightly purple, saucer-shaped object descend toward a nearby paddock known as The Grange, then rise rapidly and disappear toward the northwest. Some witnesses later recalled a circular area of flattened grass and claimed that men in suits confiscated film and warned people not to discuss the event. Suggested explanations have included a high-altitude balloon or military target aircraft, but no definitive explanation has been established.",
    source: "Westall High School Faculty & Student Witnesses",
    image: "images/incidents/WESTALL UFO INCIDENT.jpg",
    images: ["images/incidents/WESTALL UFO INCIDENT.jpg"]
  },
  {
    id: "uap-14",
    title: "Shag Harbour Incident",
    name: "SHAG HARBOUR INCIDENT",
    date: "1967-10-04",
    year: 1967,
    location: "Nova Scotia, Canada",
    country: "Canada",
    coords: [43.5000, -65.7000],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "GLOWING ORANGE ORB",
    description: "On October 4, 1967, residents and responding RCMP officers reported seeing a roughly 60-foot object with flashing amber lights descend toward Shag Harbour, Nova Scotia, at an estimated 45-degree angle. Believing an aircraft might have crashed, authorities began a search; witnesses reported yellow foam on the water, but no wreckage was found. Canadian military records document an underwater search that did not identify the object. Later accounts claim it travelled about 25 miles underwater toward Shelburne, where the Navy searched, and then surfaced and flew away. Those details have not been independently established. Canadian authorities recorded the case as unidentified; no definitive explanation has been confirmed.",
    source: "Royal Canadian Mounted Police (RCMP) Incident Log",
    image: "images/incidents/SHAG HARBOUR INCIDENT.jpg",
    images: ["images/incidents/SHAG HARBOUR INCIDENT.jpg"]
  },
  {
    id: "uap-16",
    title: "Coyame UFO Incident",
    name: "COYAME UFO INCIDENT",
    date: "1974-08-25",
    year: 1974,
    location: "Coyame, Chihuahua, Mexico",
    country: "Mexico",
    coords: [29.4600, -105.0800],
    status: "CLASSIFIED",
    category: "CLASSIFIED",
    type: "METALLIC SPHERE / MID-AIR COLLISION",
    description: "Later UFO accounts allege that on August 25, 1974, U.S. air-defense radar tracked a fast-moving unknown object toward the Texas border before it changed course and collided with a civilian Cessna near Coyame, Chihuahua. The same accounts claim Mexican teams found the aircraft and a metallic, disc-shaped object, and that U.S. personnel crossed the border, intercepted the recovery convoy, and seized the craft and the pilots' bodies. These details rely on unverified reports and alleged leaked documents; neither government has confirmed the event, and no physical evidence or reliable official record has substantiated the claimed collision or recovery.",
    source: "US Air Defense Radar Logs & Cross-Border Reports",
    image: "images/incidents/COYAME UFO INCIDENT.jpg",
    images: ["images/incidents/COYAME UFO INCIDENT.jpg"]
  },
  {
    id: "uap-10",
    title: "Tehran UFO Incident",
    name: "TEHRAN UFO INCIDENT",
    date: "1976-09-19",
    year: 1976,
    location: "Tehran, Iran",
    country: "Iran",
    coords: [35.6892, 51.3890],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "DIAMOND BRIGHT METALLIC",
    description: "Iranian Air Force F-4 Phantoms lost instruments and weapons control approaching a brilliant UAP over Tehran, one losing its missile lock as a smaller object detached and approached. Confirmed in a declassified US DIA report.",
    source: "US Defense Intelligence Agency (DIA) Report",
    image: "images/gallery/3994c5d06c599e8194152b7bd10fd7bc.jpg",
    images: ["images/gallery/3994c5d06c599e8194152b7bd10fd7bc.jpg"]
  },
  {
    id: "uap-18",
    title: "Kaikoura Lights",
    name: "KAIKOURA LIGHTS",
    date: "1978-12-21",
    year: 1978,
    location: "Kaikoura, South Island, New Zealand",
    country: "New Zealand",
    coords: [-42.4000, 173.6800],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "PULSATING ORBS / RADAR TARGET",
    description: "On December 21, 1978, crew aboard a Safe Air cargo aircraft reported bright, erratic lights near Kaikoura, New Zealand, while unusual radar returns were reported by air-traffic controllers. On December 31, a television crew aboard another cargo flight filmed a glowing light that appeared to move alongside the aircraft. Proposed explanations have included squid-fishing boat lamps, Venus, meteors, and atmospheric or optical effects such as light refracted through temperature-inversion layers. These explanations may account for some observations, but investigators and commentators disagreed and no single explanation has been established for every report.",
    source: "Wellington Air Traffic Control Radar & Filmed Footage",
    image: "images/incidents/KAIKOURA LIGHTS.jpg",
    images: ["images/incidents/KAIKOURA LIGHTS.jpg"]
  },
  {
    id: "uap-09",
    title: "Rendlesham Forest",
    name: "RENDLESHAM FOREST",
    date: "1980-12-26",
    year: 1980,
    location: "Suffolk, United Kingdom",
    country: "United Kingdom",
    coords: [52.0833, 1.4333],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "TRIANGULAR METALLIC CRAFT",
    description: "On December 26–28, 1980, U.S. Air Force personnel at RAF Woodbridge and RAF Bentwaters reported unusual lights near Rendlesham Forest. Deputy base commander Lt. Col. Charles Halt led a patrol and recorded observations of lights and radiation readings; witnesses also reported marks on the ground, while some later accounts described a structured craft. The UK Ministry of Defence judged the reports to have no defence significance and recorded no radar evidence of an unidentified object. Suggested explanations include the Orford Ness lighthouse, meteors, and bright stars, though the reports remain disputed.",
    source: "Lt. Col. Charles Halt Official Memo & Audio Tape",
    image: "images/incidents/RENDLESHAM FOREST.jpg",
    images: ["images/incidents/RENDLESHAM FOREST.jpg"]
  },
  {
    id: "uap-11",
    title: "Belgian UFO Wave",
    name: "BELGIAN UFO WAVE",
    date: "1989-11-29",
    year: 1989,
    location: "Eupen and surrounding areas, Belgium",
    country: "Belgium",
    coords: [50.8503, 4.3517],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "LARGE BLACK TRIANGLE",
    description: "On the night of November 29, 1989, around 140 reports—including accounts from police officers—in Eupen and nearby areas of Belgium described a large, silent, low-flying triangular shape with bright corner lights and, in some reports, a pulsing red light. Sightings continued across Belgium into 1990, drawing thousands of reports. Belgian Air Force F-16s were scrambled in March 1990 and obtained radar lock-ons during some encounters, but pilots did not make visual contact. Former Belgian Air Force officials said investigators could not identify the reported phenomena; weather-related interference may have contributed to some radar returns, and the evidence did not establish abnormal air activity. Suggested explanations have included misidentified aircraft or helicopters and atmospheric effects.",
    source: "Belgian Air Force Radar Lock Records",
    image: "images/incidents/BELGIAN UFO WAVE.jpg",
    images: ["images/incidents/BELGIAN UFO WAVE.jpg"]
  },
  {
    id: "uap-15",
    title: "Varginha Incident",
    name: "VARGINHA INCIDENT",
    date: "1996-01-20",
    year: 1996,
    location: "Varginha, Minas Gerais, Brazil",
    country: "Brazil",
    coords: [-21.5515, -45.4300],
    status: "CLASSIFIED",
    category: "CLASSIFIED",
    type: "SUBMARINE-LIKE / OCCUPANTS",
    description: "Witnesses reported a damaged, submarine-shaped craft and a strange red-eyed creature near a wall in Varginha. Local firefighters responded, and a hospital reportedly received unusual biological specimens under military guard.",
    source: "Brazilian Military & Medical Personnel Reports",
    image: "images/incidents/VARGINHA INCIDENT.jpg",
    images: ["images/incidents/VARGINHA INCIDENT.jpg"]
  },
  {
    id: "uap-12",
    title: "Phoenix Lights",
    name: "PHOENIX LIGHTS",
    date: "1997-03-13",
    year: 1997,
    location: "Phoenix, AZ, USA",
    country: "USA",
    coords: [33.4484, -112.0740],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "MASSIVE V-SHAPED CRAFT",
    description: "Thousands witnessed a city-block-sized V-shaped formation of lights float silently across Arizona. Then-Governor Fife Symington mocked the sighting publicly but later admitted he believed it was a genuine unexplained craft.",
    source: "Civilian & Former Arizona Governor Fife Symington Testimony",
    image: "images/incidents/PHOENIX LIGHTS.jpg",
    images: ["images/incidents/PHOENIX LIGHTS.jpg"]
  },
  {
    id: "uap-06",
    title: "Nimitz TAC-2 / FLIR1",
    name: "NIMITZ TAC-2 / FLIR1",
    date: "2004-11-14",
    year: 2004,
    location: "Pacific Ocean (San Diego Coast)",
    country: "USA",
    coords: [31.7500, -117.7800],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "TIC-TAC (40FT SMOOTH WHITE)",
    description: "USS Nimitz Strike Group radar tracked UAPs dropping from 80,000ft to sea level in seconds. Cmdr. David Fravor visually engaged a 40ft smooth white oblong craft that mirrored his jet's turns before vanishing instantly.",
    source: "US Navy Strike Fighter Squadron 41 (VFA-41)",
    image: "images/incidents/NIMITZ TAC-2 FLIRI.jpg",
    images: ["images/incidents/NIMITZ TAC-2 FLIRI.jpg"]
  },
  {
    id: "uap-17",
    title: "O'Hare Airport Incident",
    name: "O'HARE AIRPORT INCIDENT",
    date: "2006-11-07",
    year: 2006,
    location: "Chicago, IL, USA",
    country: "USA",
    coords: [41.9742, -87.9073],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "METALLIC DISC / HOLE IN CLOUDS",
    description: "12 United Airlines employees watched a metallic disc hover over Gate C17 for 15 minutes before shooting up through the clouds, punching a clean hole behind it. The FAA declined to formally investigate.",
    source: "United Airlines Ground Crew & Tower Audio Tape",
    image: "images/incidents/O'HARE AIRPORT INCIDENT.jpg",
    images: ["images/incidents/O'HARE AIRPORT INCIDENT.jpg"]
  },
  {
    id: "uap-07",
    title: "Gimbal Incident",
    name: "GIMBAL INCIDENT",
    date: "2015-01-21",
    year: 2015,
    location: "US East Coast (Atlantic)",
    country: "USA",
    coords: [36.0000, -75.0000],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "SPHERE ENCLOSING CUBE / GIMBAL",
    description: "Navy F/A-18 pilots filmed a rotating, top-like craft flying straight into 120-knot headwinds with no visible propulsion. The Pentagon officially declassified the footage in 2020, confirming it as genuine Navy sensor video.",
    source: "US Department of Defense Declassified Footage",
    image: "images/incidents/GIMBAL INCIDENT.jpg",
    images: ["images/incidents/GIMBAL INCIDENT.jpg"]
  },
  {
    id: "uap-19",
title: "Kumburgaz UFO Incident",
name: "KUMBURGAZ UFO INCIDENT",
date: "2007–2009",
year: 2007,
location: "Yeni Kent, Kumburgaz, Istanbul, Turkey",
country: "Turkey",
coords: [41.0358, 28.4418], 
status: "UNRESOLVED",
category: "UNRESOLVED",
type: "UNIDENTIFIED LIGHTS / DISC-LIKE SHAPES",
description: "Between 2007 and 2009, night watchman Yalçın Yalman recorded unusual lights and disc-like shapes off Kumburgaz, Turkey. Other witnesses also reported sightings. A preliminary TÜBİTAK examination of the 2007 footage could not determine the objects' identity, distance, or size and did not confirm an extraterrestrial origin.",
source: "Yalçın Yalman recordings / Reported TÜBİTAK preliminary examination",
image: "images/incidents/yalcin-yalman-istanbul-kumburgaz-1.jpg",
images: ["images/incidents/yalcin-yalman-istanbul-kumburgaz-1.jpg"]
    
  },
  {
    id: "uap-08",
    title: "GoFast Incident",
    name: "GOFAST INCIDENT",
    date: "2015-01-21",
    year: 2015,
    location: "Atlantic Ocean (Florida Coast)",
    country: "USA",
    coords: [32.0000, -78.0000],
    status: "UNRESOLVED",
    category: "UNRESOLVED",
    type: "SMALL FAST SPHERE",
    description: "A Navy strike fighter's ATFLIR pod tracked a small oval object skimming fast over open water off Florida. Later analysis suggests its apparent extreme speed may partly be a parallax illusion from the aircraft's own motion.",
    source: "US Navy ATFLIR Telemetry Logs",
    image: "images/incidents/GOFAST INCIDENT.jpg",
    images: ["images/incidents/GOFAST INCIDENT.jpg"]
  },
  {
    id: "uap-20",
title: "Ariel School Incident",
name: "ARIEL SCHOOL INCIDENT",
date: "1994-09-16",
year: 1994,
location: "Ariel School, Ruwa, Zimbabwe",
country: "Zimbabwe",
coords: [-17.8615, 31.2913], 
status: "UNRESOLVED",
category: "UNRESOLVED",
type: "REPORTED SILVER CRAFT / HUMANOID FIGURES",
description: "On September 16, 1994, approximately 62 children at Ariel School reported seeing silver craft and small humanoid figures near the school grounds during morning break. Their accounts were documented through interviews and drawings by researcher Cynthia Hind and later psychiatrist John E. Mack. The incident remains disputed, and an extraterrestrial origin has not been established.",
source: "Student testimony and drawings / Cynthia Hind and John E. Mack interviews",
image: "images/incidents/ariel-school-ruwa-childrens-sketches.jpg",
images: ["images/incidents/ariel-school-ruwa-childrens-sketches.jpg"],
  }
  
];

// Universal Exports (Browser Window + Node Environments)
if (typeof window !== "undefined") {
  window.EDITS_INCIDENT_LOG = EDITS_INCIDENT_LOG;
  window.INCIDENTS = EDITS_INCIDENT_LOG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = EDITS_INCIDENT_LOG;
}
