import {
  Cctv,
  Network,
  Building2,
  ShieldCheck,
  Blocks,
  Wrench,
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
]
