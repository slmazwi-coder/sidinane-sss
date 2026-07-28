import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon } from 'lucide-react';

export const About = () => {
  const [campusFailed, setCampusFailed] = useState(false);

  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h1 className="section-title">About Sidinane S.S.S.</h1>

        {/* Our School */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="border-l-4 pl-5 mb-6" style={{ borderColor: '#5BC0EB' }}>
              <h2 className="text-2xl font-bold text-school-blue">Our School</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed text-base">
              <p>Sidinane Senior Secondary School, fondly known as Sidinane S.S.S., is a proudly public, no-fee comprehensive high school situated in the Xaxazana Village area of Mount Fletcher (Matatiele), in the Eastern Cape province of South Africa. Founded in 1995, the school serves the Elundini Local Municipality community under the Joe Gqabi District of Education.</p>
              <p>Driven by the motto "Success Thru Education," Sidinane S.S.S. nurtures 1,291 learners — 721 male and 570 female — and is supported by 63 dedicated staff members. The school offers a broad curriculum spanning academic, technical, and vocational streams, equipping learners with the skills and knowledge needed for higher education, employment, and active citizenship.</p>
              <p>The school is known for its vibrant school culture, spirited matric farewell traditions, strong performance in choral and cultural competitions, and a growing track record of academic achievement. Sidinane S.S.S. remains a cornerstone institution for the community of Mount Fletcher.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl border-4 border-[#eef0f7] h-[280px] sm:h-[360px]"
          >
            {!campusFailed ? (
              <img
                src="/assets/about/scampus.png"
                alt="Sidinane S.S.S. campus"
                className="w-full h-full object-cover"
                onError={() => setCampusFailed(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#061530] via-[#0A1F44] to-[#1B4F72] flex items-center justify-center">
                <div className="text-center text-white/70 px-6">
                  <div className="mx-auto mb-3 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/15">
                    <ImageIcon />
                  </div>
                  <div className="font-semibold">Campus image</div>
                  <div className="text-sm text-white/60 font-mono">public/assets/about/</div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Principal's Message */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-24"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-school-blue mb-2">Principal's Message</h2>
            <div className="w-16 h-1 mx-auto rounded-full" style={{ backgroundColor: '#5BC0EB' }} />
          </div>

          <div className="bg-[#f0f6fa] rounded-3xl overflow-hidden shadow-lg border border-[#d6e5ef]">
            <div className="grid grid-cols-1 md:grid-cols-3">
              <div className="flex flex-col items-center justify-center bg-school-blue p-8 md:p-10">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 shadow-xl mb-5" style={{ borderColor: '#5BC0EB' }}>
                  <img
                    src="/assets/staff/mavuma.png"
                    alt="Mr Lungisile George Mavuma"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <h3 className="text-lg font-bold text-white text-center leading-tight">Mr Lungisile George Mavuma</h3>
                <p className="text-sm font-semibold mt-1 text-center" style={{ color: '#5BC0EB' }}>Principal</p>
                <div className="w-10 h-0.5 mt-4 rounded-full opacity-60" style={{ backgroundColor: '#5BC0EB' }} />
              </div>

              <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>Welcome to Sidinane Senior Secondary School. We are committed to providing a safe, inclusive and stimulating environment that enables every learner to reach their full potential.</p>
                  <p>We value respect, integrity and ubuntu. Our motto — "Success Thru Education" — guides everything we do. Together with our dedicated staff of 63 educators and support personnel, we strive to equip our learners with the academic, technical and life skills they need to succeed.</p>
                  <p>We invite parents and the community to join us in shaping the future of our learners.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* School Details */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-school-blue mb-6 text-center">School Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { label: 'EMIS Number', value: '200501098' },
              { label: 'School Type', value: 'Comprehensive/Technical' },
              { label: 'Quintile', value: 'Q2 (No-Fee School)' },
              { label: 'Province', value: 'Eastern Cape' },
              { label: 'District', value: 'Joe Gqabi' },
              { label: 'Municipality', value: 'Elundini Local Municipality' },
              { label: 'Principal Email', value: 'principal.200501098@ecschools.org.za' },
              { label: 'Enrolment', value: '1,291 (721 male, 570 female)' },
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 text-center">
                <p className="text-xs font-bold text-school-blue uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-gray-700 font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};
