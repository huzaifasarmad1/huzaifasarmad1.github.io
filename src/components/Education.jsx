import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import { education } from '../data/portfolioData';
import ParticleCanvas from './ParticleCanvas';

export default function Education() {
  return (
    <section id="education" className="section">
      <ParticleCanvas />
      <div className="section-inner relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-8 md:mb-10">
            <span className="exp-label">Academic Background</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mt-3">Education</h2>
          </div>

          {education.map((item) => (
            <article key={item.degree} className="exp-entry__card">
              <div className="exp-entry__header">
                <span className="exp-entry__icon !mb-0" aria-hidden="true">
                  <HiAcademicCap />
                </span>
                <span className="exp-entry__period">{item.period}</span>
              </div>
              <h3 className="exp-entry__role">{item.degree}</h3>
              <p className="exp-entry__company !mb-0">{item.school}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
