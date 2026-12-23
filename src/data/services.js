import {
  Cctv,
  Network,
  Building2,
  ShieldCheck,
  Blocks,
  Wrench,
  Monitor,
  Wrench as WrenchAMC,
  Bell,
} from 'lucide-react'

export const services = [
  {
    id: 'elv-systems',
    title: 'ELV Systems',
    shortDescription:
      'Electronic low-voltage solutions that keep people, property and operations connected and protected.',
    description:
      'Electronic Low Voltage systems form the nervous system of every modern building. We design, supply and commission surveillance, access control, structured cabling, IP telephony, public address and intercom systems — fully integrated and engineered for reliability.',
    icon: Cctv,
    image:
      'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1200&q=80',
    items: [
      'CCTV Surveillance',
      'Access Control',
      'Structured Cabling',
      'IP Telephony',
      'Public Address Systems',
      'Intercom Systems',
    ],
  },
  {
    id: 'it-networking',
    title: 'IT & Networking',
    shortDescription:
      'Enterprise-grade networking and IT infrastructure designed for performance, resilience and scale.',
    description:
      'A dependable network is the foundation of every digital operation. We deliver enterprise networking, structured Wi-Fi, server and data center solutions built for performance, security and future growth.',
    icon: Network,
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Enterprise Networking',
      'Wi-Fi Solutions',
      'Network Infrastructure',
      'Server Solutions',
      'Data Center Solutions',
    ],
  },
  {
    id: 'smart-buildings',
    title: 'Smart Building Solutions',
    shortDescription:
      'Intelligent building technologies that automate environments and elevate occupant experience.',
    description:
      'Smart buildings respond, adapt and optimize. We integrate building management systems, automation, smart lighting and intelligent controls to create environments that are efficient, comfortable and sustainable.',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Building Management Systems (BMS)',
      'Home Automation',
      'Smart Lighting',
      'Intelligent Controls',
    ],
  },
  {
    id: 'security-solutions',
    title: 'Security Solutions',
    shortDescription:
      'Integrated physical and electronic security systems for comprehensive protection.',
    description:
      'Security works best when every layer is connected. We design integrated security systems combining video surveillance, access management and monitoring into one cohesive, intelligent platform.',
    icon: ShieldCheck,
    image:
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Integrated Security Systems',
      'Video Surveillance',
      'Advanced Access Management',
    ],
  },
  {
    id: 'system-integration',
    title: 'System Integration',
    shortDescription:
      'Unified technology ecosystems that connect disparate systems into one intelligent platform.',
    description:
      'The real value of technology emerges when systems work together. We specialize in multi-system integration and centralized monitoring — connecting ELV, IT, security and automation into unified, intelligent ecosystems.',
    icon: Blocks,
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Centralized Monitoring',
      'Multi-System Integration',
      'Customized Technology Solutions',
    ],
  },
  {
    id: 'technical-services',
    title: 'Technical Services',
    shortDescription:
      'End-to-end project execution from installation through commissioning and ongoing support.',
    description:
      'Great technology deserves great execution. Our technical services team handles professional installation, rigorous testing and commissioning, preventive maintenance and responsive technical support.',
    icon: Wrench,
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    items: [
      'Installation',
      'Testing and Commissioning',
      'Preventive Maintenance',
      'Technical Support',
    ],
  },
  {
    id: 'audio-visual-solutions',
    title: 'Audio Visual Solutions',
    shortDescription:
      'Professional sound systems, high-definition displays, video conferencing, digital signage, and integrated AV systems.',
    description:
      'We deliver advanced audio visual solutions, including professional sound systems, high-definition displays, video conferencing, digital signage, and integrated AV systems. We provide customized solutions for seamless communication, collaboration, and enhanced multimedia experiences across commercial and residential environments.',
    icon: Monitor,
    image: '/audio-visual-solutions.jpg',
    items: [
      'Professional Sound Systems',
      'High-Definition Displays',
      'Video Conferencing',
      'Digital Signage',
      'Integrated AV Systems',
    ],
  },
  {
    id: 'annual-maintenance-contract',
    title: 'Annual Maintenance Contract',
    shortDescription:
      'Comprehensive AMC services for IT and ELV systems — preventive maintenance, inspections, troubleshooting, repairs, and technical support.',
    description:
      'We offer comprehensive Annual Maintenance Contract (AMC) services to ensure the smooth, reliable, and efficient operation of your IT and ELV systems. Our services include regular preventive maintenance, system inspections, troubleshooting, repairs, and technical support to minimize downtime, enhance system performance, and extend equipment lifespan.',
    icon: WrenchAMC,
    image: '/annual-maintenance-contract.jpg',
    items: [
      'Preventive Maintenance',
      'System Inspections',
      'Troubleshooting & Repairs',
      'Technical Support',
    ],
  },
  {
    id: 'nurse-calling-system',
    title: 'Nurse Calling System',
    shortDescription:
      'Professional supply, installation, configuration, testing, and maintenance of advanced nurse call systems.',
    description:
      'We provide professional supply, installation, configuration, testing, and maintenance of advanced nurse call systems to improve patient safety, staff response times, and healthcare service efficiency.',
    icon: Bell,
    image: '/nurse-calling-system.jpg',
    items: [
      'Supply & Installation',
      'Configuration & Testing',
      'Maintenance',
      'Patient Safety Solutions',
    ],
  },
]
