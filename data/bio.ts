export const bio = {
  avatar: "/profile/avatar.jpg",
  initials: "PF",
  role: "Computer Engineering Student",
  university: "University of Florida",
  location: "Gainesville, Florida",
  about: [
    "I’m a computer engineering student at the University of Florida. I work on embedded firmware and PCB design, with a focus on the hardware and software that connect sensors, motors, and controllers.",
    "At UF’s Machine Intelligence Lab, I build custom boards and write firmware for robotic systems. My independent projects include a ROS 2 robot that maps its surroundings, an STM32 telemetry node, and SystemVerilog testbenches for digital hardware.",
  ],
  experience: [
    {
      lab: "UF Machine Intelligence Lab",
      role: "Electrical Engineer",
      period: "January 2026 – Present",
      contributions: [
        "Designed a two-layer, I²C-controlled servo PCB for an autonomous underwater vehicle.",
        "Wrote RP2350 firmware for ultrasonic and time-of-flight sensing on the TerraGator and integrated an ESP32 Bluetooth interface for motor control.",
      ],
    },
    {
      lab: "UF Smart Construction Informatics Lab (IoT-ACRES)",
      role: "Embedded Hardware Engineer",
      period: "June 2025 – August 2026",
      contributions: [
        "Integrated BME680 environmental sensors on STM32-based nodes and packaged readings and battery status for LoRaWAN uplinks.",
        "Designed and assembled two-layer PCBs and helped introduce a reflow process that cut soldering time from three hours to 30 minutes per unit.",
      ],
    },
  ],
  education: {
    degree: "B.S. in Computer Engineering",
    period: "Expected May 2028",
    coursework:
      "Computer architecture, digital design, microprocessor applications, operating systems, and electronic circuits.",
  },
} as const;
