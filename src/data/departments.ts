import type {
  CampusShift,
  DepartmentDefinition,
  RoutineSlot,
  StudyTask,
  WeeklyRoutine
} from '../types/routine';

export const POLYTECHNIC_SEMESTERS = [
  '1st Semester',
  '2nd Semester',
  '3rd Semester',
  '4th Semester',
  '5th Semester',
  '6th Semester',
  '7th Semester',
  '8th Semester'
] as const;

export const POLYTECHNIC_DEPARTMENTS: DepartmentDefinition[] = [
  {
    id: 'cst',
    shortCode: 'CST',
    btebCode: '666',
    name: 'Computer Science and Technology',
    cluster: 'computing',
    summary: 'Software engineering, algorithms, operating systems, web development, and automation labs.',
    subjects: [
      { id: 'cst-1', code: 'MATH-2', name: 'Mathematics II', color: 'periwinkle', topics: 'Calculus, vectors, and integration' },
      { id: 'cst-2', code: 'JAVA', name: 'Java Programming', color: 'apricot', topics: 'OOP, inheritance, and interfaces' },
      { id: 'cst-3', code: 'OS-IT', name: 'OS Power User and IT Support', color: 'periwinkle', topics: 'Linux, shell, and hardware diagnostics' },
      { id: 'cst-4', code: 'N8N', name: 'Workflow Automation', color: 'apricot', topics: 'APIs, webhooks, and low-code pipelines' },
      { id: 'cst-5', code: 'DSA-DE', name: 'Data Structures and Digital Logic', color: 'periwinkle', topics: 'Trees, graphs, and sequential circuits' },
      { id: 'cst-6', code: 'WEB-DEV', name: 'Web Design and Development', color: 'periwinkle', topics: 'Responsive UI, TypeScript, and CSS' },
      { id: 'cst-7', code: 'CP-EVS', name: 'Computer Peripherals and Comm.', color: 'apricot', topics: 'I/O interfaces and business writing' },
      { id: 'cst-8', code: 'PYTHON', name: 'Python Practice Lab', color: 'apricot', topics: 'Scripting and problem-solving sprints' }
    ]
  },
  {
    id: 'civil',
    shortCode: 'CT',
    btebCode: '664',
    name: 'Civil Technology',
    cluster: 'core',
    summary: 'Surveying, structural mechanics, reinforced concrete, estimating, and AutoCAD drafting.',
    subjects: [
      { id: 'ct-1', code: 'SURV-2', name: 'Surveying II', color: 'periwinkle', topics: 'Theodolite, leveling, and total station' },
      { id: 'ct-2', code: 'STRUCT', name: 'Structural Mechanics', color: 'apricot', topics: 'Bending moments, shear, and trusses' },
      { id: 'ct-3', code: 'CONST', name: 'Construction Process', color: 'periwinkle', topics: 'Masonry, foundations, and concrete mix' },
      { id: 'ct-4', code: 'ESTIM', name: 'Estimating and Costing', color: 'apricot', topics: 'Quantity takeoff and rate analysis' },
      { id: 'ct-5', code: 'GEOTECH', name: 'Geotechnical Engineering', color: 'periwinkle', topics: 'Soil mechanics and bearing capacity' },
      { id: 'ct-6', code: 'TRANS', name: 'Transportation Engineering', color: 'periwinkle', topics: 'Highway geometry and pavement design' },
      { id: 'ct-7', code: 'HYDR', name: 'Hydraulics and Fluid Flow', color: 'apricot', topics: 'Open channel flow and pipe networks' },
      { id: 'ct-8', code: 'CAD-CT', name: 'Civil AutoCAD Drafting Lab', color: 'apricot', topics: '2D building plans and section sheets' }
    ]
  },
  {
    id: 'electrical',
    shortCode: 'ET',
    btebCode: '667',
    name: 'Electrical Technology',
    cluster: 'core',
    summary: 'AC/DC circuits, transformers, power distribution, switchgear, and industrial wiring.',
    subjects: [
      { id: 'et-1', code: 'CIRC-2', name: 'Electrical Circuits II', color: 'periwinkle', topics: 'AC resonance, polyphase, and transients' },
      { id: 'et-2', code: 'MACH-1', name: 'DC and AC Machines', color: 'apricot', topics: 'Transformers, induction motors, and alternators' },
      { id: 'et-3', code: 'INST', name: 'Electrical Installation and Planning', color: 'periwinkle', topics: 'Load schedules, earthing, and safety' },
      { id: 'et-4', code: 'POWER', name: 'Transmission and Distribution', color: 'apricot', topics: 'Substations, cables, and line protection' },
      { id: 'et-5', code: 'DIGI', name: 'Digital Electronics', color: 'periwinkle', topics: 'Logic gates, counters, and flip-flops' },
      { id: 'et-6', code: 'MEAS', name: 'Electrical Measurement', color: 'periwinkle', topics: 'Bridges, oscilloscopes, and energy meters' },
      { id: 'et-7', code: 'SWGR', name: 'Switchgear and Protection', color: 'apricot', topics: 'Relays, circuit breakers, and fault analysis' },
      { id: 'et-8', code: 'EW-LAB', name: 'Electrical Workshop Practice', color: 'apricot', topics: 'Motor winding and panel board wiring' }
    ]
  },
  {
    id: 'electronics',
    shortCode: 'ENT',
    btebCode: '668',
    name: 'Electronics Technology',
    cluster: 'computing',
    summary: 'Semiconductors, microcontrollers, PCB layout, industrial electronics, and RF communication.',
    subjects: [
      { id: 'ent-1', code: 'EDC', name: 'Electronic Devices and Circuits', color: 'periwinkle', topics: 'BJT, MOSFET amplifiers, and feedback' },
      { id: 'ent-2', code: 'UP-INT', name: 'Microprocessor and Interfacing', color: 'apricot', topics: '8086 architecture, timers, and I/O ports' },
      { id: 'ent-3', code: 'IND-EL', name: 'Industrial Electronics', color: 'periwinkle', topics: 'Thyristors, inverters, and motor drives' },
      { id: 'ent-4', code: 'COMM', name: 'Communication Engineering', color: 'apricot', topics: 'AM/FM modulation and digital links' },
      { id: 'ent-5', code: 'DIG-2', name: 'Digital Electronics II', color: 'periwinkle', topics: 'Registers, ADC/DAC, and memory systems' },
      { id: 'ent-6', code: 'CTRL', name: 'Control Systems', color: 'periwinkle', topics: 'Transfer functions and stability loops' },
      { id: 'ent-7', code: 'PCB', name: 'PCB Design and Fabrication', color: 'apricot', topics: 'Schematic capture and board soldering' },
      { id: 'ent-8', code: 'EMB-C', name: 'Embedded C Practice', color: 'apricot', topics: 'Microcontroller firmware and sensors' }
    ]
  },
  {
    id: 'mechanical',
    shortCode: 'MT',
    btebCode: '670',
    name: 'Mechanical Technology',
    cluster: 'core',
    summary: 'Thermodynamics, fluid machinery, machine shop manufacturing, and SolidWorks CAD.',
    subjects: [
      { id: 'mt-1', code: 'MECH', name: 'Engineering Mechanics', color: 'periwinkle', topics: 'Statics, friction, and dynamics' },
      { id: 'mt-2', code: 'THERMO', name: 'Thermodynamics', color: 'apricot', topics: 'Laws of heat, gas cycles, and boilers' },
      { id: 'mt-3', code: 'FLUID', name: 'Fluid Mechanics and Machinery', color: 'periwinkle', topics: 'Bernoulli flow, pumps, and turbines' },
      { id: 'mt-4', code: 'MFG', name: 'Manufacturing Process', color: 'apricot', topics: 'Casting, welding, and CNC machining' },
      { id: 'mt-5', code: 'SOM', name: 'Strength of Materials', color: 'periwinkle', topics: 'Stress, strain, torsion, and columns' },
      { id: 'mt-6', code: 'METRO', name: 'Metrology and Quality Control', color: 'periwinkle', topics: 'Tolerances, gauges, and inspection' },
      { id: 'mt-7', code: 'MDES', name: 'Design of Machine Elements', color: 'apricot', topics: 'Shafts, gears, bearings, and fasteners' },
      { id: 'mt-8', code: 'CAD-MT', name: 'Mechanical CAD and Shop Lab', color: 'apricot', topics: '3D assembly modeling and lathe practice' }
    ]
  },
  {
    id: 'power',
    shortCode: 'PT',
    btebCode: '671',
    name: 'Power Technology',
    cluster: 'core',
    summary: 'IC engines, steam turbines, power plant operations, hydraulics, and renewable systems.',
    subjects: [
      { id: 'pt-1', code: 'ICE', name: 'Internal Combustion Engines', color: 'periwinkle', topics: 'Otto, diesel cycles, and fuel systems' },
      { id: 'pt-2', code: 'PLANT', name: 'Power Plant Engineering', color: 'apricot', topics: 'Thermal, hydro, and combined cycle plants' },
      { id: 'pt-3', code: 'TURB', name: 'Steam and Gas Turbines', color: 'periwinkle', topics: 'Nozzles, staging, and governing systems' },
      { id: 'pt-4', code: 'HEAT', name: 'Heat Transfer and Boilers', color: 'apricot', topics: 'Heat exchangers and steam generation' },
      { id: 'pt-5', code: 'HYD-M', name: 'Hydraulic Machinery', color: 'periwinkle', topics: 'Centrifugal pumps and Pelton turbines' },
      { id: 'pt-6', code: 'EL-PWR', name: 'Electrical Power Fundamentals', color: 'periwinkle', topics: 'Generators, buses, and grid synchronization' },
      { id: 'pt-7', code: 'RENEW', name: 'Renewable Energy Systems', color: 'apricot', topics: 'Solar PV, wind, and biogas engineering' },
      { id: 'pt-8', code: 'PT-LAB', name: 'Engine Diagnostics Lab', color: 'apricot', topics: 'Performance testing and valve timing' }
    ]
  },
  {
    id: 'architecture',
    shortCode: 'AT',
    btebCode: '661',
    name: 'Architecture Technology',
    cluster: 'core',
    summary: 'Architectural design studio, working drawings, climate design, and 3D BIM modeling.',
    subjects: [
      { id: 'at-1', code: 'STUDIO', name: 'Architectural Design Studio', color: 'periwinkle', topics: 'Spatial planning, massing, and circulation' },
      { id: 'at-2', code: 'BMAT', name: 'Building Materials and Detailing', color: 'apricot', topics: 'Timber, masonry, glass, and joinery' },
      { id: 'at-3', code: 'GRAPH', name: 'Architectural Graphics', color: 'periwinkle', topics: 'Perspective, axonometric, and rendering' },
      { id: 'at-4', code: 'WDRAW', name: 'Working Drawings', color: 'apricot', topics: 'Permit plans, elevations, and sections' },
      { id: 'at-5', code: 'HIST', name: 'History of Architecture', color: 'periwinkle', topics: 'Bengal vernacular, classical, and modern' },
      { id: 'at-6', code: 'CLIM', name: 'Environmental Design', color: 'periwinkle', topics: 'Daylighting, ventilation, and acoustics' },
      { id: 'at-7', code: 'STR-AT', name: 'Building Structures', color: 'apricot', topics: 'Framing systems and span proportions' },
      { id: 'at-8', code: 'BIM-3D', name: 'CAD and 3D Visualization Lab', color: 'apricot', topics: 'AutoCAD, SketchUp, and Revit sheets' }
    ]
  },
  {
    id: 'automobile',
    shortCode: 'AUT',
    btebCode: '662',
    name: 'Automobile Technology',
    cluster: 'industrial',
    summary: 'Automotive engines, drivetrain, vehicle electronics, OBD diagnostics, and hybrid systems.',
    subjects: [
      { id: 'aut-1', code: 'A-ENG', name: 'Automotive Engine Systems', color: 'periwinkle', topics: 'Valvetrain, lubrication, and cooling' },
      { id: 'aut-2', code: 'CHASS', name: 'Chassis and Transmission', color: 'apricot', topics: 'Clutches, gearboxes, suspension, and brakes' },
      { id: 'aut-3', code: 'A-ELEC', name: 'Auto Electrical and Electronics', color: 'periwinkle', topics: 'Charging, ignition, and ECU wiring' },
      { id: 'aut-4', code: 'EFI', name: 'Fuel Injection and OBD-II', color: 'apricot', topics: 'Sensors, injectors, and fault scanning' },
      { id: 'aut-5', code: 'EV-HYB', name: 'Hybrid and EV Fundamentals', color: 'periwinkle', topics: 'Battery packs, BMS, and traction inverters' },
      { id: 'aut-6', code: 'THERM', name: 'Applied Thermodynamics', color: 'periwinkle', topics: 'Combustion efficiency and emissions' },
      { id: 'aut-7', code: 'SERV', name: 'Fleet Maintenance Management', color: 'apricot', topics: 'Preventive checklists and safety codes' },
      { id: 'aut-8', code: 'AUT-L', name: 'Garage Overhaul Workshop', color: 'apricot', topics: 'Engine assembly and wheel alignment' }
    ]
  },
  {
    id: 'chemical',
    shortCode: 'CHT',
    btebCode: '663',
    name: 'Chemical Technology',
    cluster: 'industrial',
    summary: 'Unit operations, process stoichiometry, analytical chemistry, polymers, and plant safety.',
    subjects: [
      { id: 'cht-1', code: 'IND-CH', name: 'Industrial Chemistry', color: 'periwinkle', topics: 'Acids, fertilizers, and glass manufacturing' },
      { id: 'cht-2', code: 'UNIT-O', name: 'Unit Operations', color: 'apricot', topics: 'Distillation, filtration, and evaporation' },
      { id: 'cht-3', code: 'STOICH', name: 'Chemical Process Calculations', color: 'periwinkle', topics: 'Material and energy balances' },
      { id: 'cht-4', code: 'POLY', name: 'Polymer and Petrochemicals', color: 'apricot', topics: 'Refining, plastics, and synthetic fibers' },
      { id: 'cht-5', code: 'FLUID', name: 'Fluid Flow and Heat Transfer', color: 'periwinkle', topics: 'Pumping, piping, and heat exchangers' },
      { id: 'cht-6', code: 'ANALYT', name: 'Analytical Chemistry', color: 'periwinkle', topics: 'Titration, spectrophotometry, and pH' },
      { id: 'cht-7', code: 'SAFETY', name: 'Process Safety and Environment', color: 'apricot', topics: 'HAZOP, effluent treatment, and storage' },
      { id: 'cht-8', code: 'CHT-L', name: 'Chemical Analysis Lab', color: 'apricot', topics: 'Sample testing and titration reports' }
    ]
  },
  {
    id: 'food',
    shortCode: 'FT',
    btebCode: '669',
    name: 'Food Technology',
    cluster: 'industrial',
    summary: 'Food chemistry, microbiology, preservation engineering, HACCP quality control, and dairy.',
    subjects: [
      { id: 'ft-1', code: 'F-CHEM', name: 'Food Chemistry and Nutrition', color: 'periwinkle', topics: 'Carbohydrates, lipids, proteins, and enzymes' },
      { id: 'ft-2', code: 'MICRO', name: 'Food Microbiology', color: 'apricot', topics: 'Fermentation, spoilage, and pathogen control' },
      { id: 'ft-3', code: 'PROC', name: 'Food Processing and Preservation', color: 'periwinkle', topics: 'Pasteurization, drying, and cold chain' },
      { id: 'ft-4', code: 'DAIRY', name: 'Dairy and Bakery Technology', color: 'apricot', topics: 'Milk processing, dough rheology, and baking' },
      { id: 'ft-5', code: 'HACCP', name: 'Quality Control and Food Safety', color: 'periwinkle', topics: 'BSTI standards, ISO 22000, and audits' },
      { id: 'ft-6', code: 'PACK', name: 'Food Packaging Engineering', color: 'periwinkle', topics: 'Barrier films, canning, and shelf life' },
      { id: 'ft-7', code: 'F-ENG', name: 'Food Engineering Operations', color: 'apricot', topics: 'Thermal processing and refrigeration' },
      { id: 'ft-8', code: 'FT-LAB', name: 'Food Quality Testing Lab', color: 'apricot', topics: 'Moisture, acidity, and microbial plating' }
    ]
  },
  {
    id: 'environmental',
    shortCode: 'ENVT',
    btebCode: '690',
    name: 'Environmental Technology',
    cluster: 'industrial',
    summary: 'Water treatment, wastewater engineering, air quality, solid waste systems, and GIS.',
    subjects: [
      { id: 'env-1', code: 'WATER', name: 'Water Supply and Treatment', color: 'periwinkle', topics: 'Coagulation, filtration, and disinfection' },
      { id: 'env-2', code: 'WASTE', name: 'Wastewater Engineering', color: 'apricot', topics: 'ETP design, BOD/COD, and activated sludge' },
      { id: 'env-3', code: 'E-CHEM', name: 'Environmental Chemistry', color: 'periwinkle', topics: 'Pollutant pathways and water testing' },
      { id: 'env-4', code: 'AIR', name: 'Air and Noise Pollution Control', color: 'apricot', topics: 'Scrubbers, cyclones, and emissions monitoring' },
      { id: 'env-5', code: 'SWM', name: 'Solid Waste Management', color: 'periwinkle', topics: 'Landfills, composting, and recycling' },
      { id: 'env-6', code: 'EIA', name: 'Environmental Impact Assessment', color: 'periwinkle', topics: 'DoE compliance and site audits' },
      { id: 'env-7', code: 'GIS', name: 'GIS and Environmental Mapping', color: 'apricot', topics: 'Spatial layers and watershed mapping' },
      { id: 'env-8', code: 'ENV-L', name: 'Field Sampling and Lab', color: 'apricot', topics: 'DO, turbidity, and heavy-metal assays' }
    ]
  },
  {
    id: 'rac',
    shortCode: 'RAC',
    btebCode: '672',
    name: 'Refrigeration and Air Conditioning',
    cluster: 'industrial',
    summary: 'HVAC load calculation, vapor compression cycles, chillers, duct design, and controls.',
    subjects: [
      { id: 'rac-1', code: 'REF-C', name: 'Refrigeration Cycles', color: 'periwinkle', topics: 'Vapor compression, refrigerants, and COP' },
      { id: 'rac-2', code: 'HVAC', name: 'Air Conditioning Design', color: 'apricot', topics: 'Cooling load estimation and zoning' },
      { id: 'rac-3', code: 'PSYCH', name: 'Psychrometrics and Comfort', color: 'periwinkle', topics: 'Enthalpy, humidity charts, and coils' },
      { id: 'rac-4', code: 'CHILL', name: 'Commercial Chiller Systems', color: 'apricot', topics: 'Cooling towers, AHUs, and VRF units' },
      { id: 'rac-5', code: 'CTRL', name: 'HVAC Electrical Controls', color: 'periwinkle', topics: 'Thermostats, relays, and inverter drives' },
      { id: 'rac-6', code: 'DUCT', name: 'Duct Sizing and Sheet Metal', color: 'periwinkle', topics: 'Airflow velocity and static pressure loss' },
      { id: 'rac-7', code: 'COMP', name: 'Compressors and Condensers', color: 'apricot', topics: 'Scroll, screw, and expansion devices' },
      { id: 'rac-8', code: 'RAC-L', name: 'Brazing and Charging Lab', color: 'apricot', topics: 'Vacuuming, leak tests, and recovery' }
    ]
  },
  {
    id: 'telecommunication',
    shortCode: 'TCT',
    btebCode: '694',
    name: 'Telecommunication Technology',
    cluster: 'computing',
    summary: 'Optical fiber networks, cellular 4G/5G systems, microwave links, and IP routing.',
    subjects: [
      { id: 'tct-1', code: 'DCOMM', name: 'Digital Communication Systems', color: 'periwinkle', topics: 'PCM, QAM, multiplexing, and error coding' },
      { id: 'tct-2', code: 'OPTIC', name: 'Optical Fiber Networks', color: 'apricot', topics: 'FTTH, splicing, OTDR, and WDM links' },
      { id: 'tct-3', code: 'CELL', name: 'Mobile and Cellular Networks', color: 'periwinkle', topics: 'LTE/5G architecture, BTS, and handoffs' },
      { id: 'tct-4', code: 'NET', name: 'IP Networking and Routing', color: 'apricot', topics: 'Subnetting, VLANs, OSPF, and BGP' },
      { id: 'tct-5', code: 'MWAVE', name: 'Microwave and Satellite Links', color: 'periwinkle', topics: 'Waveguides, link budgets, and dishes' },
      { id: 'tct-6', code: 'ANT', name: 'Antennas and Propagation', color: 'periwinkle', topics: 'Dipoles, arrays, and RF path loss' },
      { id: 'tct-7', code: 'VOIP', name: 'Switching and VoIP Systems', color: 'apricot', topics: 'SIP trunks, signaling, and QoS' },
      { id: 'tct-8', code: 'TCT-L', name: 'Fiber and Network Lab', color: 'apricot', topics: 'Fusion splicing and router configuration' }
    ]
  },
  {
    id: 'textile',
    shortCode: 'TE',
    btebCode: '695',
    name: 'Textile Engineering',
    cluster: 'industrial',
    summary: 'Yarn spinning, weaving, knitting, wet dyeing, textile testing, and apparel CAD.',
    subjects: [
      { id: 'te-1', code: 'YARN', name: 'Yarn Manufacturing', color: 'periwinkle', topics: 'Carding, combing, and ring spinning' },
      { id: 'te-2', code: 'WEAVE', name: 'Fabric Structure and Weaving', color: 'apricot', topics: 'Looms, weave plans, and GSM calculation' },
      { id: 'te-3', code: 'WET', name: 'Wet Processing and Dyeing', color: 'periwinkle', topics: 'Scouring, bleaching, and reactive dyes' },
      { id: 'te-4', code: 'KNIT', name: 'Knitting Technology', color: 'apricot', topics: 'Circular, flat knitting, and stitch density' },
      { id: 'te-5', code: 'FIBER', name: 'Textile Fiber Science', color: 'periwinkle', topics: 'Cotton, polyester, and blended properties' },
      { id: 'te-6', code: 'TEST', name: 'Textile Testing and Quality', color: 'periwinkle', topics: 'Tensile strength, colorfastness, and AQL' },
      { id: 'te-7', code: 'MERCH', name: 'Apparel Merchandising', color: 'apricot', topics: 'Costing sheets, tech packs, and lead times' },
      { id: 'te-8', code: 'TE-LAB', name: 'Garment CAD and Testing Lab', color: 'apricot', topics: 'Marker planning and fabric inspection' }
    ]
  },
  {
    id: 'ipct',
    shortCode: 'IPCT',
    btebCode: '692',
    name: 'Instrumentation and Process Control',
    cluster: 'computing',
    summary: 'Industrial sensors, PID loops, PLC/SCADA programming, pneumatic controls, and calibration.',
    subjects: [
      { id: 'ip-1', code: 'SENS', name: 'Sensors and Transducers', color: 'periwinkle', topics: 'RTDs, thermocouples, pressure, and flow' },
      { id: 'ip-2', code: 'PLC', name: 'PLC and SCADA Automation', color: 'apricot', topics: 'Ladder logic, HMIs, and Modbus links' },
      { id: 'ip-3', code: 'PID', name: 'Process Control Engineering', color: 'periwinkle', topics: 'Closed-loop tuning and cascade control' },
      { id: 'ip-4', code: 'PNEU', name: 'Pneumatic and Hydraulic Control', color: 'apricot', topics: 'Control valves, actuators, and positioners' },
      { id: 'ip-5', code: 'SIG', name: 'Signal Conditioning and 4-20mA', color: 'periwinkle', topics: 'Op-amp filters, HART, and telemetry' },
      { id: 'ip-6', code: 'D-INS', name: 'Digital Instrumentation', color: 'periwinkle', topics: 'Data acquisition and smart transmitters' },
      { id: 'ip-7', code: 'SAFE', name: 'Plant Safety Interlocks', color: 'apricot', topics: 'ESD systems and hazardous area ratings' },
      { id: 'ip-8', code: 'IP-LAB', name: 'Calibration and Loop Lab', color: 'apricot', topics: 'Dead-weight testers and PLC benches' }
    ]
  },
  {
    id: 'mechatronics',
    shortCode: 'MCT',
    btebCode: '693',
    name: 'Mechatronics Technology',
    cluster: 'computing',
    summary: 'Robotics kinematics, PLC automation, embedded controllers, CNC machining, and actuators.',
    subjects: [
      { id: 'mct-1', code: 'ROBO', name: 'Robotics Fundamentals', color: 'periwinkle', topics: 'Kinematics, grippers, and path planning' },
      { id: 'mct-2', code: 'PLC-A', name: 'Industrial Automation and PLC', color: 'apricot', topics: 'Timers, counters, and conveyor control' },
      { id: 'mct-3', code: 'MCU', name: 'Embedded Microcontrollers', color: 'periwinkle', topics: 'PWM, stepper drives, and serial buses' },
      { id: 'mct-4', code: 'ACTU', name: 'Sensors and Servo Actuators', color: 'apricot', topics: 'Encoders, BLDC motors, and pneumatics' },
      { id: 'mct-5', code: 'CNC', name: 'CAD/CAM and CNC Machining', color: 'periwinkle', topics: 'G-code toolpaths and precision parts' },
      { id: 'mct-6', code: 'PELEC', name: 'Power Electronics', color: 'periwinkle', topics: 'H-bridges, converters, and VFD drives' },
      { id: 'mct-7', code: 'MECH', name: 'Mechanisms and Dynamics', color: 'apricot', topics: 'Linkages, gear trains, and vibration' },
      { id: 'mct-8', code: 'MCT-L', name: 'Mechatronics Integration Lab', color: 'apricot', topics: 'Autonomous rig builds and testing' }
    ]
  },
  {
    id: 'emt',
    shortCode: 'EMT',
    btebCode: '686',
    name: 'Electro-Medical Technology',
    cluster: 'industrial',
    summary: 'Biomedical instruments, imaging systems, patient monitors, clinical safety, and diagnostics.',
    subjects: [
      { id: 'emt-1', code: 'BIO-I', name: 'Biomedical Instrumentation', color: 'periwinkle', topics: 'ECG, EEG, EMG, and bio-electrodes' },
      { id: 'emt-2', code: 'IMAG', name: 'Medical Imaging Systems', color: 'apricot', topics: 'X-ray, ultrasound, CT, and MRI principles' },
      { id: 'emt-3', code: 'ANAT', name: 'Human Anatomy and Physiology', color: 'periwinkle', topics: 'Cardiovascular, nervous, and respiratory' },
      { id: 'emt-4', code: 'MON', name: 'Patient Monitoring and ICU Gear', color: 'apricot', topics: 'SpO2, ventilators, and infusion pumps' },
      { id: 'emt-5', code: 'CLAB', name: 'Clinical Laboratory Equipment', color: 'periwinkle', topics: 'Analyzers, centrifuges, and autoclaves' },
      { id: 'emt-6', code: 'HSAFE', name: 'Hospital Electrical Safety', color: 'periwinkle', topics: 'Isolated power, leakage current, and grounding' },
      { id: 'emt-7', code: 'DEL-M', name: 'Medical Electronics Circuits', color: 'apricot', topics: 'Instrumentation amps and noise rejection' },
      { id: 'emt-8', code: 'EMT-L', name: 'Biomedical Calibration Lab', color: 'apricot', topics: 'Troubleshooting and preventive checks' }
    ]
  }
];

export function getDepartmentById(deptId?: string): DepartmentDefinition {
  return (
    POLYTECHNIC_DEPARTMENTS.find((d) => d.id === deptId) || POLYTECHNIC_DEPARTMENTS[0]
  );
}

export function buildPresetsForDepartment(
  deptId: string,
  shift: CampusShift = '2nd'
): {
  college: RoutineSlot[];
  normal: RoutineSlot[];
  weekend: RoutineSlot[];
} {
  const dept = getDepartmentById(deptId);
  const s = dept.subjects;
  const sub = (i: number) => s[i % s.length];

  const college: RoutineSlot[] =
    shift === '1st'
      ? [
          { id: 'c-1', start: '05:30', end: '06:00', title: 'Wake Up and Fresh Up', category: 'personal', subjectId: null },
          { id: 'c-2', start: '06:00', end: '06:45', title: sub(0).name, category: 'study', subjectId: sub(0).id },
          { id: 'c-3', start: '06:45', end: '07:15', title: 'Breakfast and Get Ready', category: 'meal', subjectId: null },
          { id: 'c-4', start: '07:15', end: '08:00', title: 'Transit to Polytechnic Campus', category: 'commute', subjectId: null },
          { id: 'c-5', start: '08:00', end: '13:15', title: `${dept.shortCode} 1st Shift Classes and Labs`, category: 'college', subjectId: null },
          { id: 'c-6', start: '13:15', end: '14:15', title: 'Return, Lunch and Rest', category: 'meal', subjectId: null },
          { id: 'c-7', start: '14:15', end: '15:30', title: 'Midday Recovery Nap', category: 'break', subjectId: null },
          { id: 'c-8', start: '15:30', end: '16:30', title: `${sub(1).name} (Core Priority)`, category: 'study', subjectId: sub(1).id },
          { id: 'c-9', start: '16:30', end: '17:15', title: sub(2).name, category: 'skill', subjectId: sub(2).id },
          { id: 'c-10', start: '17:15', end: '18:00', title: 'Tea and Outdoor Walk', category: 'break', subjectId: null },
          { id: 'c-11', start: '18:00', end: '19:00', title: sub(3).name, category: 'skill', subjectId: sub(3).id },
          { id: 'c-12', start: '19:00', end: '20:00', title: sub(4).name, category: 'study', subjectId: sub(4).id },
          { id: 'c-13', start: '20:00', end: '20:45', title: 'Dinner and Social Break', category: 'meal', subjectId: null },
          { id: 'c-14', start: '20:45', end: '21:30', title: sub(5).name, category: 'study', subjectId: sub(5).id },
          { id: 'c-15', start: '21:30', end: '22:15', title: sub(6).name, category: 'study', subjectId: sub(6).id },
          { id: 'c-16', start: '22:15', end: '23:00', title: 'Lab Sheet Wrap-up and Relax', category: 'break', subjectId: null },
          { id: 'c-17', start: '23:00', end: '05:30', title: 'Sleep and Recovery', category: 'sleep', subjectId: null }
        ]
      : [
          { id: 'c-1', start: '05:00', end: '05:30', title: 'Wake Up and Fresh Up', category: 'personal', subjectId: null },
          { id: 'c-2', start: '05:30', end: '06:15', title: sub(0).name, category: 'study', subjectId: sub(0).id },
          { id: 'c-3', start: '06:15', end: '06:45', title: 'Breakfast and Morning Routine', category: 'meal', subjectId: null },
          { id: 'c-4', start: '06:45', end: '07:45', title: `${sub(1).name} (Daily Priority)`, category: 'study', subjectId: sub(1).id },
          { id: 'c-5', start: '07:45', end: '08:30', title: sub(2).name, category: 'skill', subjectId: sub(2).id },
          { id: 'c-6', start: '08:30', end: '09:15', title: sub(3).name, category: 'skill', subjectId: sub(3).id },
          { id: 'c-7', start: '09:15', end: '09:30', title: 'Recharge Break', category: 'break', subjectId: null },
          { id: 'c-8', start: '09:30', end: '10:15', title: sub(4).name, category: 'study', subjectId: sub(4).id },
          { id: 'c-9', start: '10:15', end: '10:45', title: sub(5).name, category: 'study', subjectId: sub(5).id },
          { id: 'c-10', start: '10:45', end: '11:30', title: 'Shower and Get Ready', category: 'personal', subjectId: null },
          { id: 'c-11', start: '11:30', end: '12:15', title: 'Lunch', category: 'meal', subjectId: null },
          { id: 'c-12', start: '12:15', end: '13:30', title: 'Transit to Polytechnic Campus', category: 'commute', subjectId: null },
          { id: 'c-13', start: '13:30', end: '18:00', title: `${dept.shortCode} 2nd Shift Classes and Labs`, category: 'college', subjectId: null },
          { id: 'c-14', start: '18:00', end: '19:00', title: 'Return, Refresh and Snacks', category: 'personal', subjectId: null },
          { id: 'c-15', start: '19:00', end: '20:00', title: 'Targeted Daily Review', category: 'study', subjectId: null },
          { id: 'c-16', start: '20:00', end: '21:00', title: 'Dinner and Social Break', category: 'meal', subjectId: null },
          { id: 'c-17', start: '21:00', end: '21:45', title: sub(6).name, category: 'study', subjectId: sub(6).id },
          { id: 'c-18', start: '21:45', end: '23:00', title: 'Day Wrap-up and Relaxation', category: 'break', subjectId: null },
          { id: 'c-19', start: '23:00', end: '05:00', title: 'Sleep and Recovery', category: 'sleep', subjectId: null }
        ];

  const normal: RoutineSlot[] = [
    { id: 'n-1', start: '05:00', end: '05:30', title: 'Wake Up and Fresh Up', category: 'personal', subjectId: null },
    { id: 'n-2', start: '05:30', end: '06:15', title: sub(0).name, category: 'study', subjectId: sub(0).id },
    { id: 'n-3', start: '06:15', end: '06:45', title: 'Breakfast and Morning Routine', category: 'meal', subjectId: null },
    { id: 'n-4', start: '06:45', end: '07:45', title: `${sub(1).name} (Daily Priority)`, category: 'study', subjectId: sub(1).id },
    { id: 'n-5', start: '07:45', end: '08:30', title: sub(2).name, category: 'skill', subjectId: sub(2).id },
    { id: 'n-6', start: '08:30', end: '09:15', title: sub(3).name, category: 'skill', subjectId: sub(3).id },
    { id: 'n-7', start: '09:15', end: '09:30', title: 'Recharge Break', category: 'break', subjectId: null },
    { id: 'n-8', start: '09:30', end: '10:30', title: `${sub(4).name} (Deep Session)`, category: 'study', subjectId: sub(4).id },
    { id: 'n-9', start: '10:30', end: '11:00', title: sub(5).name, category: 'study', subjectId: sub(5).id },
    { id: 'n-10', start: '11:00', end: '11:30', title: 'Short Walk and Break', category: 'break', subjectId: null },
    { id: 'n-11', start: '11:30', end: '12:15', title: 'Lunch', category: 'meal', subjectId: null },
    { id: 'n-12', start: '12:15', end: '14:00', title: 'Midday Rest and Power Nap', category: 'break', subjectId: null },
    { id: 'n-13', start: '14:00', end: '15:00', title: sub(6).name, category: 'study', subjectId: sub(6).id },
    { id: 'n-14', start: '15:00', end: '15:30', title: 'Afternoon Tea and Fresh Air', category: 'break', subjectId: null },
    { id: 'n-15', start: '15:30', end: '16:30', title: `Focused Revision (${sub(1).code}, ${sub(4).code})`, category: 'study', subjectId: sub(1).id },
    { id: 'n-16', start: '16:30', end: '18:30', title: 'Free Time and Outdoor Activity', category: 'break', subjectId: null },
    { id: 'n-17', start: '18:30', end: '19:30', title: 'Dinner and Chat', category: 'meal', subjectId: null },
    { id: 'n-18', start: '19:30', end: '20:30', title: 'Evening Study Review and Practice', category: 'study', subjectId: null },
    { id: 'n-19', start: '20:30', end: '22:30', title: 'Leisure and Wind Down', category: 'break', subjectId: null },
    { id: 'n-20', start: '22:30', end: '23:00', title: 'Bedtime Preparation', category: 'personal', subjectId: null },
    { id: 'n-21', start: '23:00', end: '05:00', title: 'Sleep and Recovery', category: 'sleep', subjectId: null }
  ];

  const weekend: RoutineSlot[] = [
    { id: 'w-1', start: '05:00', end: '05:30', title: 'Wake Up and Fresh Up', category: 'personal', subjectId: null },
    { id: 'w-2', start: '05:30', end: '06:15', title: sub(0).name, category: 'study', subjectId: sub(0).id },
    { id: 'w-3', start: '06:15', end: '06:45', title: 'Breakfast and Morning Routine', category: 'meal', subjectId: null },
    { id: 'w-4', start: '06:45', end: '07:45', title: sub(1).name, category: 'study', subjectId: sub(1).id },
    { id: 'w-5', start: '07:45', end: '08:30', title: sub(2).name, category: 'skill', subjectId: sub(2).id },
    { id: 'w-6', start: '08:30', end: '09:15', title: sub(3).name, category: 'skill', subjectId: sub(3).id },
    { id: 'w-7', start: '09:15', end: '09:30', title: 'Recharge Break', category: 'break', subjectId: null },
    { id: 'w-8', start: '09:30', end: '10:30', title: sub(4).name, category: 'study', subjectId: sub(4).id },
    { id: 'w-9', start: '10:30', end: '11:00', title: sub(5).name, category: 'study', subjectId: sub(5).id },
    { id: 'w-10', start: '11:00', end: '11:30', title: 'Short Break', category: 'break', subjectId: null },
    { id: 'w-11', start: '11:30', end: '12:15', title: 'Lunch', category: 'meal', subjectId: null },
    { id: 'w-12', start: '12:15', end: '14:00', title: 'Midday Rest and Power Nap', category: 'break', subjectId: null },
    { id: 'w-13', start: '14:00', end: '15:00', title: sub(6).name, category: 'study', subjectId: sub(6).id },
    { id: 'w-14', start: '15:00', end: '15:30', title: 'Afternoon Tea', category: 'break', subjectId: null },
    { id: 'w-15', start: '15:30', end: '16:30', title: `${sub(7).name} (Weekend Focus)`, category: 'skill', subjectId: sub(7).id },
    { id: 'w-16', start: '16:30', end: '18:30', title: 'Free Time and Recreation', category: 'break', subjectId: null },
    { id: 'w-17', start: '18:30', end: '19:30', title: 'Dinner and Refreshment', category: 'meal', subjectId: null },
    { id: 'w-18', start: '19:30', end: '20:30', title: `${dept.shortCode} Weekly Lab Review and Prep`, category: 'study', subjectId: null },
    { id: 'w-19', start: '20:30', end: '22:30', title: 'Relaxation and Hobbies', category: 'break', subjectId: null },
    { id: 'w-20', start: '22:30', end: '23:00', title: 'Bedtime Preparation', category: 'personal', subjectId: null },
    { id: 'w-21', start: '23:00', end: '05:00', title: 'Sleep and Recovery', category: 'sleep', subjectId: null }
  ];

  return { college, normal, weekend };
}

export function buildWeeklyRoutineForDepartment(
  deptId: string,
  shift: CampusShift = '2nd'
): WeeklyRoutine {
  const { college, normal, weekend } = buildPresetsForDepartment(deptId, shift);
  return {
    sat: weekend,
    sun: college,
    mon: college,
    tue: college,
    wed: normal,
    thu: college,
    fri: weekend
  };
}

export function buildStarterTasksForDepartment(deptId: string): StudyTask[] {
  const dept = getDepartmentById(deptId);
  const s = dept.subjects;
  return [
    {
      id: `task-${dept.id}-1`,
      title: `Complete ${s[0].name} problem set and class notes`,
      subjectId: s[0].id,
      priority: 'urgent',
      status: 'pending',
      dueDate: 'Today',
      pomodorosCompleted: 0,
      pomodorosEstimated: 3
    },
    {
      id: `task-${dept.id}-2`,
      title: `Prepare ${s[1].name} lab sheet and diagrams`,
      subjectId: s[1].id,
      priority: 'high',
      status: 'pending',
      dueDate: 'Tomorrow',
      pomodorosCompleted: 0,
      pomodorosEstimated: 2
    },
    {
      id: `task-${dept.id}-3`,
      title: `Revise ${s[4].name} key formulas for midterm`,
      subjectId: s[4].id,
      priority: 'medium',
      status: 'pending',
      dueDate: 'This Week',
      pomodorosCompleted: 0,
      pomodorosEstimated: 2
    }
  ];
}
