export const site = {
  name: "Peter Feng",
  fullName: "Hongyi (Peter) Feng",
  description:
    "Computer engineering at the University of Florida. Embedded firmware, PCB design, robotics, and digital verification.",
  links: {
    github: "https://github.com/PETERFEE",
    linkedin: "https://www.linkedin.com/in/peterfeng718",
    email: "mailto:fenghon000@gmail.com",
    resume: "/peter-feng-resume.pdf",
  },
} as const;

export const contactLinks = [
  { label: "Email", href: site.links.email },
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
] as const;

export const skills = [
  { group: "Programming & HDL", items: ["C / C++", "Python", "SystemVerilog", "VHDL"] },
  { group: "Embedded & Robotics", items: ["FreeRTOS", "STM32", "ESP32", "RP2350", "ROS 2", "Raspberry Pi", "SLAM Toolbox"] },
  { group: "Hardware & Verification", items: ["Altium Designer", "UVM", "FPGA", "LTspice"] },
  { group: "Interfaces & Protocols", items: ["I²C", "UART", "CAN", "SPI", "LoRaWAN", "MQTT"] },
] as const;
