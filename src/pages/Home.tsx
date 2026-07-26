import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, User, Megaphone, ArrowRight, BookOpen } from 'lucide-react';

const stats = [
  { label: 'Total Learners', value: '1,291', icon: Users },
  { label: 'Male Learners', value: '721', icon: User },
  { label: 'Female Learners', value: '570', icon: User },
  { label: 'Dedicated Staff', value: '63', icon: Award },
];

export const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Notices */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-7 flex gap-4 items-start">
              <div className="p-3 rounded-2xl bg-white border border-blue-100 text-school-blue shrink-0">
                <Megaphone size={22} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-sm font-black uppercase tracking-widest text-school-blue">Notice</div>
                  <span className="px-2 py-1 rounded-full text-xs font-bold bg-white border border-blue-100 text-gray-700">2026</span>
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mt-2">2026 Admissions applications are open</h3>
                <p className="text-gray-700 mt-1">Applications for the <span className="font-bold">2026</span> academic year are now open. Grades 10–12.</p>
                <a href="/admissions" className="mt-4 inline-flex items-center gap-2 text-school-blue font-bold">
                  Apply now <ArrowRight size={18} />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50 p-6 sm:p-7 flex gap-4 items-start">
              <div className="p-3 rounded-2xl bg-white border border-amber-100 text-school-blue shrink-0">
                <BookOpen size={22} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="text-sm font-black uppercase tracking-widest text-school-blue">Academics</div>
                  <span className="px-2 py-1 rounded-full text-xs font-bold bg-white border border-amber-100 text-gray-700">CAPS</span>
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mt-2">Comprehensive & Technical Curriculum</h3>
                <p className="text-gray-700 mt-1">Full academic and technical programme from Grade 10 to 12 including Agricultural Sciences, Engineering & Commerce.</p>
                <a href="/subjects" className="mt-4 inline-flex items-center gap-2 text-school-blue font-bold">
                  View subjects <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gray-50 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="section-title">Learner Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="bg-white p-4 md:p-6 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 md:gap-4 border-b-4 border-school-blue text-center md:text-left min-w-0"
            >
              <div className="p-2.5 md:p-3.5 bg-blue-50 rounded-xl text-school-blue shrink-0">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <div className="min-w-0 overflow-hidden">
                <p className="text-xl md:text-3xl font-bold text-gray-900 break-words">{stat.value}</p>
                <p className="text-xs md:text-sm text-gray-500 font-medium break-words leading-tight">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Motto Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="section-title">Our Motto</h2>
          <p className="text-2xl text-gray-700 leading-relaxed font-light italic">
            "Success Thru Education"
          </p>
          <p className="mt-6 text-gray-500 text-lg max-w-2xl mx-auto">
            A Quintile 2, no-fee comprehensive public school in Mount Fletcher, Eastern Cape —
            serving the Xaxazana Village and Elundini Local Municipality community since 1995, preparing learners for the National Senior Certificate from Grade 10 through Grade 12.
          </p>
        </div>
      </section>
    </div>
  );
};
