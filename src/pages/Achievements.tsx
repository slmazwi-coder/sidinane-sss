import React from 'react';
import { motion } from 'motion/react';
import { Trophy, TrendingUp, Award, Star } from 'lucide-react';

const achievements = [
  {
    year: '2025',
    title: 'Life Orientation Excellence Award',
    description: 'Ms. Mvinjelwa and learner Mvinjelwa NA received trophies for outstanding achievement in Life Orientation (Grade 11) — demonstrating the school\'s commitment to holistic learner development.',
    icon: Trophy,
    highlight: true,
  },
  {
    year: 'Ongoing',
    title: 'District Choir & Cultural Competitions',
    description: 'Sidinane S.S.S. regularly participates in the Alfred Nzo West District Education events, including choral and cultural competitions at Matatiele.',
    icon: Award,
    highlight: false,
  },
  {
    year: 'Ongoing',
    title: 'Academic Awards & Proficiency Day',
    description: 'The school holds an annual Celebration of Proficiency Day, awarding trophies and certificates per subject per grade to recognise academic excellence.',
    icon: Star,
    highlight: false,
  },
  {
    year: 'Ongoing',
    title: 'Growing Matric Results',
    description: 'Sidinane S.S.S. continues to improve its National Senior Certificate results year on year, striving to meet and exceed provincial benchmarks.',
    icon: TrendingUp,
    highlight: false,
  },
];

export const Achievements = () => {
  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Achievements</h1>
        <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 -mt-4">
          We celebrate the academic excellence and extracurricular accomplishments of our learners and staff.
        </p>

        {/* Highlight card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden mb-12 shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #061530 0%, #0A1F44 100%)' }}
        >
          <div className="p-8 sm:p-12 text-center text-white">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <Trophy size={36} style={{ color: '#5BC0EB' }} />
              </div>
            </div>
            <p className="text-white/70 uppercase tracking-widest text-sm font-bold mb-2">Academic Excellence</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Success Thru Education</h2>
            <p className="text-xl text-white/80 mb-1">Celebrating Our Learners & Educators</p>
            <p className="text-white/60 mb-6">Annual Proficiency Day Awards & District Competitions</p>
            <div className="flex justify-center gap-2 flex-wrap">
              <span className="px-4 py-1.5 rounded-full bg-white/20 text-sm font-semibold">#SuccessThruEducation</span>
              <span className="px-4 py-1.5 rounded-full bg-white/20 text-sm font-semibold">#SidinaneSSS</span>
            </div>
          </div>
        </motion.div>

        {/* All achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-2xl p-6 border-2 ${a.highlight ? 'border-school-blue bg-blue-50' : 'border-gray-100 bg-white'} shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-school-blue/10 text-school-blue shrink-0">
                  <a.icon size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-school-blue uppercase tracking-widest">{a.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{a.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{a.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
