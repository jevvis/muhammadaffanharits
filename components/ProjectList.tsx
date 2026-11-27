'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Customer Service Specialist", en: "Customer Service Specialist" },
    description: { id: "Verifikasi data, dokumentasi kendala pelanggan, pembaruan data harian, dan koordinasi lintas divisi.", en: "Data verification, customer issue documentation, daily data updates, and cross-division coordination." },
    framework: "SHOPEE INDONESIA, DESEMBER 2025 — JUNI 2026",
    techStack: ["Customer Service", "SOP"],
  },
  {
    number: "02",
    title: { id: "Kepala Sponsorship dan Dokumentasi", en: "Head of Sponsorship and Documentation" },
    description: { id: "Pengarsipan dokumen kerja sama dan korespondensi dengan mitra eksternal.", en: "Partnership document filing and correspondence with external partners." },
    framework: "FESTIVAL BAZAR SYARIAH FEBI UIN RMS, 2024",
    techStack: ["Sponsorship", "Documentation"],
  },
  {
    number: "03",
    title: { id: "Kepala Divisi HRD", en: "Head of HRD Division" },
    description: { id: "Administrasi data anggota, jadwal, dan laporan evaluasi kinerja.", en: "Member data administration, schedules, and performance evaluation reports." },
    framework: "HIMPUNAN MAHASISWA AKUNTANSI SYARIAH, 2022",
    techStack: ["HRD", "Administration"],
  },
  {
    number: "04",
    title: { id: "Brevet Pajak A & B", en: "Tax Brevet A & B" },
    description: { id: "Lulus dengan rata-rata 88.00 (A) dari delapan materi perpajakan.", en: "Passed with an 88.00 (A) average across eight taxation subjects." },
    framework: "BIINSPIRA INSTITUTE, 2026",
    techStack: ["Tax", "Brevet"],
  },
  {
    number: "05",
    title: { id: "Aplikasi Perkantoran", en: "Office Applications" },
    description: { id: "Lulus tes Microsoft Word, Excel, dan PowerPoint.", en: "Passed Microsoft Word, Excel, and PowerPoint tests." },
    framework: "STMIK SINAR NUSANTARA SURAKARTA, 2023",
    techStack: ["Excel", "Word"],
  },
  {
    number: "06",
    title: { id: "Test of Standard English (TOSE)", en: "Test of Standard English (TOSE)" },
    description: { id: "Skor total 480.", en: "Total score 480." },
    framework: "LANGUAGE CENTER IAIN SURAKARTA, 2021",
    techStack: ["English", "TOSE"],
  },
  {
    number: "07",
    title: { id: "Sie Perlengkapan, Volunteer HMPS", en: "Equipment Section, HMPS Volunteer" },
    description: { id: "Sie Perlengkapan sebagai volunteer HMPS pada 2021 dan ASPHA 6.0 pada 2023.", en: "Equipment Section as an HMPS volunteer in 2021 and at ASPHA 6.0 in 2023." },
    framework: "HMPS AKUNTANSI SYARIAH, 2021 & 2023",
    techStack: ["Volunteer", "Event"],
  },
  {
    number: "08",
    title: { id: "Divisi Dokumentasi PBAK Fakultas", en: "Faculty PBAK Documentation Division" },
    description: { id: "Divisi Dokumentasi pada kegiatan pengenalan kampus tingkat fakultas.", en: "Documentation Division at the faculty campus orientation." },
    framework: "FAKULTAS, 2022",
    techStack: ["Volunteer", "Orientation"],
  },
  {
    number: "09",
    title: { id: "Kepala PSDM Magoestos", en: "Head of HR Development, Magoestos" },
    description: { id: "Kepala Pengembangan Sumber Daya Manusia (PSDM).", en: "Head of Human Resource Development (PSDM)." },
    framework: "KEGIATAN MAHASISWA, 2021 — 2022",
    techStack: ["Activity", "Student"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'PORTFOLIO' : 'PORTOFOLIO'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Experience, Organisation & Certification' : 'Pengalaman, Organisasi & Sertifikasi'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'Work experience, organisational roles, certifications, and campus activities.'
              : 'Pengalaman kerja, peran organisasi, sertifikasi, dan kegiatan kampus.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
