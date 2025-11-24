"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProjectDetail } from "@/components/project-detail"

const projectsData: Record<string, any> = {
  "smart-home-automation": {
    title: "Smart Home Automation",
    category: "Intermediate",
    description: "Control lights and appliances remotely using a mobile app and ESP32.",
    icon: "Home",
    tags: ["ESP32", "Blynk", "Relay"],
    color: "from-blue-500/20 to-cyan-500/20",
    fullDescription:
      "Build a comprehensive smart home automation system that allows you to control your home appliances from anywhere in the world. This project covers IoT fundamentals, cloud connectivity, and mobile app integration. You'll learn how to set up relay modules, configure WiFi on ESP32, and create automated routines.",
    components: ["ESP32 Board", "Relay Module (4-channel)", "DHT11 Sensor", "LED Indicators", "220V to 5V Adapter"],
    learningObjectives: [
      "Set up ESP32 with WiFi connectivity",
      "Integrate Blynk mobile app for remote control",
      "Implement relay switching for AC appliances",
      "Create automated routines and schedules",
      "Add voice control integration",
    ],
  },
  "iot-weather-station": {
    title: "IoT Weather Station",
    category: "Beginner",
    description: "Monitor temperature and humidity in real-time and log data to the cloud.",
    icon: "Sun",
    tags: ["DHT11", "Arduino", "Thingspeak"],
    color: "from-orange-500/20 to-yellow-500/20",
    fullDescription:
      "Create your own weather monitoring station that collects environmental data and displays it on a beautiful dashboard. Perfect for beginners to learn about sensors and cloud data logging. This project will teach you the basics of sensor interfacing, data visualization, and cloud IoT platforms.",
    components: ["Arduino Uno", "DHT11 Sensor", "16x2 LCD Display", "WiFi Module (ESP8266)", "Breadboard & Wires"],
    learningObjectives: [
      "Read temperature and humidity data from sensors",
      "Display data on LCD screen",
      "Send data to ThingSpeak cloud platform",
      "Create visualizations and graphs",
      "Set up alerts for extreme conditions",
    ],
  },
  "smart-door-lock": {
    title: "Smart Door Lock System",
    category: "Advanced",
    description: "Biometric and RFID based secure entry system with log keeping.",
    icon: "Lock",
    tags: ["RFID", "Servo", "Security"],
    color: "from-red-500/20 to-pink-500/20",
    fullDescription:
      "Design a high-security door lock system using multiple authentication methods. This advanced project teaches you about access control, data logging, and security best practices in IoT. You'll integrate multiple sensors and create a robust security system with user management capabilities.",
    components: [
      "Arduino Mega",
      "RFID-RC522 Module",
      "Fingerprint Sensor",
      "Servo Motor",
      "SD Card Module",
      "Keypad 4x4",
    ],
    learningObjectives: [
      "Implement RFID card authentication",
      "Integrate fingerprint recognition",
      "Control servo motors for lock mechanism",
      "Log entry/exit events to SD card",
      "Create admin panel for user management",
    ],
  },
  "smart-agriculture": {
    title: "Smart Agriculture",
    category: "Intermediate",
    description: "Auto-irrigation system based on soil moisture levels to save water.",
    icon: "Wifi",
    tags: ["Soil Sensor", "Water Pump", "Automation"],
    color: "from-green-500/20 to-emerald-500/20",
    fullDescription:
      "Develop an intelligent irrigation system that conserves water by monitoring soil conditions and automating watering schedules. Learn about sustainable agriculture through IoT technology. This project combines environmental sensing with automated control systems.",
    components: [
      "NodeMCU ESP8266",
      "Soil Moisture Sensor",
      "Water Pump & Relay",
      "Rain Sensor",
      "Solar Panel (optional)",
    ],
    learningObjectives: [
      "Monitor soil moisture levels accurately",
      "Automate water pump control",
      "Implement weather-based irrigation logic",
      "Create mobile notifications and alerts",
      "Optimize water usage with data analytics",
    ],
  },
  "air-quality-monitor": {
    title: "Air Quality Monitor",
    category: "Beginner",
    description: "Track air pollution levels and get alerts when quality deteriorates.",
    icon: "Wind",
    tags: ["MQ135", "PM2.5", "Dashboard"],
    color: "from-purple-500/20 to-indigo-500/20",
    fullDescription:
      "Build an air quality monitoring system that measures various pollutants and provides real-time feedback on air quality. This project teaches you about gas sensors, air quality indices, and data visualization techniques.",
    components: ["NodeMCU", "MQ135 Gas Sensor", "PM2.5 Sensor", "OLED Display", "Buzzer"],
    learningObjectives: [
      "Interface multiple gas sensors",
      "Calculate Air Quality Index (AQI)",
      "Display data on OLED screen",
      "Send alerts when pollution exceeds thresholds",
      "Create cloud dashboard for historical data",
    ],
  },
  "smart-parking": {
    title: "Smart Parking System",
    category: "Intermediate",
    description: "Detect available parking slots and guide drivers using mobile app.",
    icon: "Camera",
    tags: ["Ultrasonic", "IoT Cloud", "Mobile"],
    color: "from-teal-500/20 to-cyan-500/20",
    fullDescription:
      "Create a smart parking management system that detects available parking spaces and helps drivers find spots quickly. This project combines sensor technology with mobile app development and cloud services.",
    components: ["ESP32", "Ultrasonic Sensors (HC-SR04)", "LED Indicators", "LCD Display", "Mobile App"],
    learningObjectives: [
      "Detect vehicle presence using ultrasonic sensors",
      "Create a real-time parking availability system",
      "Build mobile app for parking guidance",
      "Implement cloud-based slot management",
      "Add payment integration (optional)",
    ],
  },
  "energy-monitor": {
    title: "Energy Monitoring",
    category: "Advanced",
    description: "Track power consumption of appliances and optimize energy usage.",
    icon: "Battery",
    tags: ["ACS712", "Analytics", "Cost Savings"],
    color: "from-yellow-500/20 to-amber-500/20",
    fullDescription:
      "Develop an advanced energy monitoring system that tracks power consumption of individual appliances and provides insights for energy optimization. Learn about power measurement, data analytics, and cost calculation.",
    components: ["Arduino Mega", "ACS712 Current Sensor", "Voltage Sensor", "SD Card Module", "LCD Display"],
    learningObjectives: [
      "Measure voltage and current accurately",
      "Calculate power consumption and cost",
      "Store data for long-term analysis",
      "Create energy usage reports",
      "Identify energy-wasting appliances",
    ],
  },
  "temperature-controller": {
    title: "Temperature Controller",
    category: "Beginner",
    description: "Maintain optimal room temperature with automated fan/heater control.",
    icon: "ThermometerSun",
    tags: ["LM35", "Relay", "Automation"],
    color: "from-red-400/20 to-orange-400/20",
    fullDescription:
      "Build an automatic temperature control system that maintains comfortable room temperature by controlling fans and heaters. This beginner-friendly project teaches the basics of sensor feedback loops and automated control.",
    components: ["Arduino Uno", "LM35 Temperature Sensor", "Relay Module", "DC Fan", "LCD Display"],
    learningObjectives: [
      "Read temperature using analog sensors",
      "Implement PID or threshold-based control",
      "Control AC appliances safely with relays",
      "Display current temperature and status",
      "Add user-configurable temperature setpoints",
    ],
  },
  "smart-street-lights": {
    title: "Smart Street Lights",
    category: "Intermediate",
    description: "Auto-dimming street lights based on motion and ambient light.",
    icon: "Sun",
    tags: ["LDR", "PIR", "Energy Saving"],
    color: "from-amber-500/20 to-yellow-500/20",
    fullDescription:
      "Create an intelligent street lighting system that saves energy by dimming lights when not needed and brightening when motion is detected. This project combines light sensing, motion detection, and power control.",
    components: ["Arduino Nano", "LDR Sensor", "PIR Motion Sensor", "LED Strips", "Power Supply"],
    learningObjectives: [
      "Detect ambient light levels with LDR",
      "Sense motion using PIR sensors",
      "Implement PWM for LED dimming",
      "Create energy-efficient control logic",
      "Add wireless mesh networking (optional)",
    ],
  },
  "health-monitoring": {
    title: "Health Monitoring",
    category: "Advanced",
    description: "Track heart rate, SpO2, and temperature with cloud storage.",
    icon: "Smartphone",
    tags: ["MAX30100", "Cloud", "Healthcare"],
    color: "from-pink-500/20 to-rose-500/20",
    fullDescription:
      "Build a comprehensive health monitoring device that tracks vital signs and stores data in the cloud for long-term health tracking. This advanced project covers biometric sensors, signal processing, and healthcare IoT.",
    components: ["ESP32", "MAX30100 Pulse Oximeter", "MLX90614 Temperature Sensor", "OLED Display", "Battery Pack"],
    learningObjectives: [
      "Interface with biometric sensors",
      "Process heart rate and SpO2 signals",
      "Measure body temperature accurately",
      "Store health data securely in cloud",
      "Create health analytics and trends",
    ],
  },
  "smart-greenhouse": {
    title: "Smart Greenhouse",
    category: "Advanced",
    description: "Automated climate control for optimal plant growth conditions.",
    icon: "Cloud",
    tags: ["Multi-Sensor", "Automation", "Agriculture"],
    color: "from-green-600/20 to-emerald-600/20",
    fullDescription:
      "Design a complete greenhouse automation system that monitors and controls temperature, humidity, soil moisture, and light levels for optimal plant growth. This complex project integrates multiple sensors and actuators.",
    components: [
      "Raspberry Pi / ESP32",
      "DHT22 Sensor",
      "Soil Moisture Sensors",
      "Light Sensors",
      "Water Pumps",
      "Exhaust Fans",
      "LED Grow Lights",
    ],
    learningObjectives: [
      "Monitor multiple environmental parameters",
      "Create automated climate control system",
      "Optimize conditions for different plants",
      "Implement machine learning for predictions",
      "Build comprehensive dashboard",
    ],
  },
  "fire-detection": {
    title: "Fire Detection System",
    category: "Intermediate",
    description: "Early fire detection with instant alerts and automated response.",
    icon: "Wifi",
    tags: ["Flame Sensor", "SMS Alert", "Safety"],
    color: "from-orange-600/20 to-red-600/20",
    fullDescription:
      "Build a fire detection and alert system that can detect flames and smoke, trigger alarms, and send instant notifications. This safety-critical project teaches you about emergency response systems and reliable IoT design.",
    components: ["NodeMCU", "Flame Sensor", "MQ2 Smoke Sensor", "Buzzer", "GSM Module", "Relay Module"],
    learningObjectives: [
      "Detect flames and smoke accurately",
      "Implement multi-level alert system",
      "Send SMS alerts to emergency contacts",
      "Trigger automated fire suppression",
      "Create fail-safe and reliable system",
    ],
  },
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const project = projectsData[id]

  if (!project) {
    return (
      <main className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button>View All Projects</Button>
          </Link>
        </div>
      </main>
    )
  }

  return <ProjectDetail project={project} id={id} />
}
