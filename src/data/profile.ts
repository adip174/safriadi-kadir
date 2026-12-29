export interface WorkExperience {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  category: 'power-plant' | 'field-practice';
  categoryLabel: string;
  summary: string;
  relatedItems: string[];
}

export interface CompetencyCertificate {
  id: string;
  title: string;
  registrationNumber: string;
  issueDate: string;
  validity: string;
  issuer: string;
  featured?: boolean;
  scopeNote: string;
}

export interface TrainingCourse {
  id: number;
  year: string;
  title: string;
  place: string;
  domain: 'Automasi & Proteksi' | 'Predictive Maintenance & Mesin' | 'K3 & SOP';
}

export interface EducationItem {
  period: string;
  institution: string;
  program?: string;
  gpa?: string;
  level: 'higher' | 'school';
}

export interface OrganizationItem {
  period: string;
  organization: string;
  position: string;
  focus: string;
}

export const PROFILE = {
  fullName: 'Safriadi Kadir',
  shortMark: 'SK',
  role: 'Electrical, Instrument & Control',
  facility: 'Suppa Wartsila Diesel Power Plant, 62,2 MW',
  city: 'Pinrang, Sulawesi Selatan',
  birthInfo: 'Pinrang, 30 Oktober 1993',
  nationality: 'Indonesia',
  address: 'BTN Permai Blok P1 No.21, Kabupaten Pinrang, Sulawesi Selatan',
  phoneDisplay: '0823-4846-8603',
  phoneHref: '+6282348468603',
  whatsappHref: 'https://wa.me/6282348468603',
  email: 'safriadi.kadir@gmail.com',
  portraitSrc: '/images/safriadi-kadir-formal.jpg',
  portraitAlt: 'Potret formal Safriadi Kadir mengenakan jas hitam dan dasi gelap',
  headlineIntro:
    'Teknisi dan praktisi kelistrikan, instrumentasi, serta sistem kontrol di pembangkit listrik tenaga diesel berkapasitas 62,2 MW di Pinrang sejak 2017.',
  specs: [
    { label: 'Pembangkit Aktif', value: '62,2 MW', detail: 'Suppa Wartsila Diesel Power Plant' },
    { label: 'Masa Tugas PLTD Suppa', value: '2017 - Kini', detail: 'Engineering, Electrical, I&C' },
    { label: 'Sertifikasi Kompetensi', value: '3 Sertifikat', detail: 'PT SKP Tenaga Listrik & LSP MKS' },
    { label: 'Latar Pendidikan', value: 'IPK 3,63', detail: 'Pendidikan Teknik Elektro, UNM' },
  ],
};

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'ic-suppa',
    period: '2023 - Sekarang',
    role: 'Electrical, Instrument and Control',
    organization: 'Suppa Wartsila Diesel Power Plant, 62,2 MW',
    location: 'Pinrang, Sulawesi Selatan',
    category: 'power-plant',
    categoryLabel: 'PLTD Suppa',
    summary:
      'Menangani sistem kelistrikan, instrumentasi, dan kontrol pada pembangkit diesel Wartsila berkapasitas 62,2 MW.',
    relatedItems: [
      'Workshop Automasi dan Konfigurasi PLC (2023)',
      'Gawai Proteksi Berdasarkan Aturan Instalasi (2023)',
    ],
  },
  {
    id: 'elec-tech-suppa',
    period: '2022 - 2023',
    role: 'Electrical Technician',
    organization: 'Suppa Wartsila Diesel Power Plant, 62,2 MW',
    location: 'Pinrang, Sulawesi Selatan',
    category: 'power-plant',
    categoryLabel: 'PLTD Suppa',
    summary:
      'Melaksanakan pekerjaan pemeliharaan dan pengawasan teknis mesin listrik serta generator pembangkit.',
    relatedItems: [
      "Sertifikasi Electrical Machines's Junior Maintenance Supervisor (2022)",
    ],
  },
  {
    id: 'eng-staff-suppa',
    period: '2017 - 2021',
    role: 'Engineering Staff',
    organization: 'Suppa Wartsila Diesel Power Plant, 62,2 MW',
    location: 'Pinrang, Sulawesi Selatan',
    category: 'power-plant',
    categoryLabel: 'PLTD Suppa',
    summary:
      'Terlibat dalam pemeliharaan berbasis CMMS, analisis getaran mesin resiprokal, predictive maintenance, sistem metering, dan manajemen risiko pembangkit.',
    relatedItems: [
      'Senior Generator Maintenance Executor (2020)',
      'Qualified Risk Management Officer (2019)',
      'CMMS, Haliza Vibration Analyzer, ABB Turbocharger & PDM (2017 - 2021)',
    ],
  },
  {
    id: 'fwp-fuji',
    period: '2016',
    role: 'Field Work Practice',
    organization: 'PT Anugerah Fuji Sejati',
    location: 'Makassar, Sulawesi Selatan',
    category: 'field-practice',
    categoryLabel: 'Praktik Lapangan',
    summary:
      'Menjalani praktik kerja lapangan di lingkungan industri kelistrikan di Makassar setelah menyelesaikan studi sarjana.',
    relatedItems: [
      'Competency-Based Training PLC Automation, Makassar Vocational Training Center (2016)',
    ],
  },
  {
    id: 'fwp-pln',
    period: '2015',
    role: 'Field Work Practice',
    organization: 'PT. PLN (Persero) Rayon Makassar Barat',
    location: 'Makassar, Sulawesi Selatan',
    category: 'field-practice',
    categoryLabel: 'Praktik Lapangan',
    summary:
      'Menjalani praktik kerja lapangan di unit operasional distribusi tenaga listrik PT. PLN (Persero) Rayon Makassar Barat.',
    relatedItems: ['Pendidikan Teknik Elektro, Universitas Negeri Makassar (2011 - 2015)'],
  },
];

export const CERTIFICATES: CompetencyCertificate[] = [
  {
    id: 'cert-supervisor',
    title: "Electrical Machines's Junior Maintenance Supervisor",
    registrationNumber: '20387.1.2022',
    issueDate: '30 Maret 2022',
    validity: '3 Tahun',
    issuer: 'PT SKP Tenaga Listrik',
    featured: true,
    scopeNote:
      'Sertifikat kompetensi pengawas pemeliharaan muda mesin listrik yang diterbitkan oleh Lembaga Sertifikasi Kompetensi PT SKP Tenaga Listrik.',
  },
  {
    id: 'cert-generator',
    title: 'Senior Generator Maintenance Executor',
    registrationNumber: '19645.1.2020',
    issueDate: '20 Mei 2020',
    validity: '3 Tahun',
    issuer: 'PT SKP Tenaga Listrik',
    scopeNote:
      'Sertifikat kompetensi pelaksana senior pemeliharaan generator tenaga listrik dari PT SKP Tenaga Listrik.',
  },
  {
    id: 'cert-risk',
    title: 'Qualified Risk Management Officer',
    registrationNumber: 'MRO.628.001140 2019',
    issueDate: '4 Oktober 2019',
    validity: '3 Tahun',
    issuer: 'LSP MKS',
    scopeNote:
      'Sertifikat kompetensi pengelolaan risiko operasional yang diterbitkan oleh Lembaga Sertifikasi Profesi LSP MKS.',
  },
];

export const TRAININGS: TrainingCourse[] = [
  {
    id: 14,
    year: '2023',
    title: 'Workshop Automasi dan Konfigurasi PLC',
    place: 'Daring',
    domain: 'Automasi & Proteksi',
  },
  {
    id: 13,
    year: '2023',
    title: 'Gawai Proteksi Berdasarkan Aturan Instalasi',
    place: 'Daring',
    domain: 'Automasi & Proteksi',
  },
  {
    id: 12,
    year: '2021',
    title: 'Training Awareness Dasar-Dasar Keselamatan dan Kesehatan Kerja',
    place: 'Daring',
    domain: 'K3 & SOP',
  },
  {
    id: 11,
    year: '2021',
    title: 'Tribology Training',
    place: 'Daring',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 10,
    year: '2021',
    title: 'Standard Operating Procedure (SOP)',
    place: 'Daring',
    domain: 'K3 & SOP',
  },
  {
    id: 9,
    year: '2020',
    title: 'K3, Health & Safety Work',
    place: 'Pinrang',
    domain: 'K3 & SOP',
  },
  {
    id: 8,
    year: '2019',
    title: 'Configuration and Troubleshooting Metering System',
    place: 'Bekasi',
    domain: 'Automasi & Proteksi',
  },
  {
    id: 7,
    year: '2019',
    title: 'Basic Predictive Maintenance (PDM)',
    place: 'Surabaya',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 6,
    year: '2019',
    title: 'Peer Group Discussion Predictive Maintenance',
    place: 'Bandung',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 5,
    year: '2019',
    title: 'Peer Group Discussion Transformator',
    place: 'Surabaya',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 4,
    year: '2018',
    title: 'ABB Turbocharger Training',
    place: 'Jakarta',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 3,
    year: '2017',
    title: 'Haliza Machinery Analyzer Training (Reciprocating Engine Vibration Analysis)',
    place: 'Pinrang',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 2,
    year: '2017',
    title: 'Workshop and Mentoring CMMS (Computerized Maintenance Management Systems) For Power Plant',
    place: 'Pinrang',
    domain: 'Predictive Maintenance & Mesin',
  },
  {
    id: 1,
    year: '2016',
    title: 'Competency-Based Training PLC Automation By Makassar Vocational Training Center',
    place: 'Makassar',
    domain: 'Automasi & Proteksi',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2011 - 2015',
    institution: 'State University of Makassar (Universitas Negeri Makassar)',
    program: 'Electrical Engineering Education',
    gpa: '3,63',
    level: 'higher',
  },
  {
    period: '2008 - 2011',
    institution: 'Senior High School No. 1 Pinrang',
    level: 'school',
  },
  {
    period: '2005 - 2008',
    institution: 'Junior High School No. 1 Pinrang',
    level: 'school',
  },
  {
    period: '1999 - 2005',
    institution: 'Elementary School No. 4 Pinrang',
    level: 'school',
  },
];

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    period: '2018 - 2021',
    organization: 'KPA Expedition Team Pinrang',
    position: 'Secretary',
    focus: 'Koordinasi administrasi tim lapangan dan kegiatan ekspedisi di Kabupaten Pinrang.',
  },
  {
    period: '2014 - 2015',
    organization: 'Unit Kegiatan Mahasiswa Search And Rescue, Universitas Negeri Makassar',
    position: 'Secretary',
    focus: 'Pengelolaan kesekretariatan organisasi relawan Search And Rescue tingkat universitas.',
  },
];
