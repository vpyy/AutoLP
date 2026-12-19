import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { projects } from '../../data/projects'

function ProjectCard({ project, index }) {
  const [ref, inView] = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: (index % 2) * 0.12 }}
      className="group overflow-hidden transition-colors duration-500"
      style={{ background: '#1C1C1C', border: '1px solid #2A2A2A' }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(201,164,92,0.4)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2A2A2A'}
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2), transparent)' }} />
        <div className="absolute bottom-4 left-4">
          <span className="font-display font-semibold text-xs tracking-widest uppercase px-3 py-1" style={{ background: '#C9A45C', color: '#101010' }}>
            {project.service}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-white text-xl mb-3 leading-snug group-hover:text-brand-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-brand-muted text-sm leading-relaxed mb-5">{project.description}</p>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          className="inline-flex items-center gap-2 text-sm font-display font-semibold tracking-wider uppercase text-brand-accent hover:gap-3 transition-all duration-300"
        >
          Tư Vấn Dự Án Tương Tự
          <ArrowRight size={15} />
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [headRef, headInView] = useScrollReveal()

  return (
    <section id="projects" className="section-padding" style={{ background: '#101010' }}>
      <div className="container-custom">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="section-label mb-3">Dự Án</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="section-heading">
                Những Dự Án<br />
                <span className="text-brand-accent">Nổi Bật</span>
              </h2>
              <span className="accent-line" />
            </div>
            <p className="text-brand-muted max-w-xs text-sm leading-relaxed">
              Mỗi dự án là minh chứng cho sự tỉ mỉ và tay nghề của đội ngũ SaiGon AutoArt.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="#gallery"
            onClick={(e) => { e.preventDefault(); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-ghost"
          >
            XEM THƯ VIỆN ẢNH
          </a>
        </motion.div>
      </div>
    </section>
  )
}
