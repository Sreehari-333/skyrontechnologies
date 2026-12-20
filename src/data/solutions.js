import {
  Building,
  Briefcase,
  Home,
  Factory,
  Cpu,
  Server,
} from 'lucide-react'

export const solutions = [
  {
    id: 'commercial-buildings',
    title: 'Commercial Buildings',
    icon: Building,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    description:
      'Integrated ELV, networking and security technologies for offices, retail and mixed-use developments — enabling seamless operations, occupant safety and efficient facility management.',
    capabilities: [
      'Access control and visitor management',
      'CCTV coverage with centralized monitoring',
      'Structured cabling for reliable connectivity',
      'Energy-aware lighting and BMS integration',
    ],
  },
  {
    id: 'corporate-offices',
    title: 'Corporate Offices',
    icon: Briefcase,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Enterprise environments demand dependable, high-performance technology. We design and deploy networking, communication and security systems that support productive, secure workplaces.',
    capabilities: [
      'Enterprise Wi-Fi and wired networking',
      'IP telephony and unified communications',
      'Video conferencing-ready infrastructure',
      'Integrated security and access systems',
    ],
  },
  {
    id: 'residential-buildings',
    title: 'Residential Buildings',
    icon: Home,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description:
      'Smart, secure and connected living environments — from multi-unit residences to premium homes — powered by automation, surveillance and structured connectivity.',
    capabilities: [
      'Home automation and smart lighting',
      'Video intercom and access control',
      'Whole-building CCTV systems',
      'Future-ready structured cabling',
    ],
  },
  {
    id: 'industrial-facilities',
    title: 'Industrial Facilities',
    icon: Factory,
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    description:
      'Robust technology infrastructure for plants, warehouses and production facilities — built to withstand demanding environments while keeping operations visible and secure.',
    capabilities: [
      'Industrial-grade surveillance systems',
      'Perimeter and access security',
      'Reliable network infrastructure',
      'Centralized monitoring and alerting',
    ],
  },
  {
    id: 'smart-buildings',
    title: 'Smart Buildings',
    icon: Cpu,
    image:
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80',
    description:
      'Buildings that think ahead. We integrate BMS, automation and IoT-ready systems to create responsive environments that optimize comfort, efficiency and sustainability.',
    capabilities: [
      'Building Management Systems (BMS)',
      'Intelligent environmental controls',
      'Smart lighting and energy management',
      'Cross-system data integration',
    ],
  },
  {
    id: 'enterprise-infrastructure',
    title: 'Enterprise Infrastructure',
    icon: Server,
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    description:
      'The backbone of modern organizations. We design, supply and integrate the networking, server and data center infrastructure that powers business-critical operations.',
    capabilities: [
      'Data center design and deployment',
      'Server and storage solutions',
      'High-availability network architecture',
      'Centralized IT monitoring',
    ],
  },
]
