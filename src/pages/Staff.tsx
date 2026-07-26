import React from 'react';


interface StaffMember {
  name: string;
  position: string;
  subject?: string;
  category: string;
  image?: string;
}

// 63 staff members generated from LIST_OF_STAFF.xls
const staffData: StaffMember[] = [
  { name: 'Wongalethu Busika', position: 'Educator', category: 'Class Teachers' },
  { name: 'Xolani Dontsa', position: 'Educator', category: 'Class Teachers' },
  { name: 'Lebohang Cressentia Giyose', position: 'Educator', category: 'Class Teachers' },
  { name: 'Getrude Jozi', position: 'Educator', category: 'Class Teachers' },
  { name: 'Ms Lefora NO', position: 'Head of Department', category: 'Departmental Heads' },
  { name: 'Makgala Mabusetsa', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mthandeni Allworth Magadla', position: 'Educator', category: 'Class Teachers' },
  { name: 'Alexius Vuyisile Magudu', position: 'Educator', category: 'Class Teachers' },
  { name: 'Bomikazi Majikijela', position: 'Educator', category: 'Class Teachers' },
  { name: 'Thandinkosi Majikijela', position: 'Educator', category: 'Class Teachers' },
  { name: 'Motlalepula Makae', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mr Manjeya SD', position: 'Head of Department', category: 'Departmental Heads' },
  { name: 'Reanetse Maumo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mr Mavuma LG', position: 'Principal', category: 'Leadership' },
  { name: 'Ayanda Ntandokazi Mbobo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nobahle Mdleleni', position: 'Educator', category: 'Class Teachers' },
  { name: 'Ntombifuthi Rose Mehlomakulu', position: 'Educator', category: 'Class Teachers' },
  { name: 'Thobekani Menyelwa', position: 'Educator', category: 'Class Teachers' },
  { name: 'Ndumiso Mgedezi', position: 'Educator', category: 'Class Teachers' },
  { name: 'Brilliantine Sthabiso Nomambo Mkhize', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mr Mlamleli PM', position: 'Deputy Principal', category: 'Leadership' },
  { name: 'Esona Fundiswa Mlengane', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nontlantla Mlumbi', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nthabeleng Enestina Molefe', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nthoesele Caroline Molefe', position: 'Educator', category: 'Class Teachers' },
  { name: 'Ms Morai M', position: 'Head of Department', category: 'Departmental Heads' },
  { name: 'Asanda Mpohlo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Anatholia Nomakhwezi Mvinjelwa', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nondumo Ndabokutya', position: 'Educator', category: 'Class Teachers' },
  { name: 'Tshepang Ned', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nosindiso Ngcobo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Aphiwe Knowledge Nodada', position: 'Educator', category: 'Class Teachers' },
  { name: 'Alfred Mncedisi Nondabula', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mr Ntlou L', position: 'Head of Department', category: 'Departmental Heads' },
  { name: 'Busisiwe Ntswabu', position: 'Educator', category: 'Class Teachers' },
  { name: 'Bulelani Nyondlo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mrs Pakkies NP', position: 'Head of Department', category: 'Departmental Heads' },
  { name: 'Busiswa Sempu', position: 'Educator', category: 'Class Teachers' },
  { name: 'Kanetso Justice Sethathi', position: 'Educator', category: 'Class Teachers' },
  { name: 'Sisipho Sicwebu', position: 'Educator', category: 'Class Teachers' },
  { name: 'Goodness Limpho Siyotula', position: 'Educator', category: 'Class Teachers' },
  { name: 'Aphinda Sonjeke', position: 'Educator', category: 'Class Teachers' },
  { name: 'Unathi Spambo', position: 'Educator', category: 'Class Teachers' },
  { name: 'Matshiliso Mariam Tsuputse', position: 'Educator', category: 'Class Teachers' },
  { name: 'Nozuko Elizabeth Valashiya', position: 'Educator', category: 'Class Teachers' },
  { name: 'Mrs Wambi N', position: 'Deputy Principal', category: 'Leadership' },
  { name: 'Noqhamasande Dlaza', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Ongezwa Gonxo', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Khauhelo Maxwell Heisi', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Thato Lairi', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Mpadiseng Lepita', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Babongile Mabingisa', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Lulama Silungisele Mdletye', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Tsokolo Mini', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Leomile Mohlomi', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Tenneth Sicelo Msolo', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Asavela Mthi', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Mandisa Brenda Nqabeni', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Nophikolomzi Eunice Sibizo', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Tholakele Sibizo', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Thuliswa Sicwebu', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Refiwe Thelejane', position: 'Support Staff', category: 'Support Staff' },
  { name: 'Mohau Tholo', position: 'Support Staff', category: 'Support Staff' },
];

const categories = ['Leadership', 'Departmental Heads', 'Class Teachers', 'Support Staff'];

const StaffCard = ({ member }: { member: StaffMember }) => (
  <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center p-6 text-center border border-[#d6e5ef] hover:-translate-y-1">
    <div className="w-24 h-24 rounded-full bg-blue-50 border-4 border-[#b8d4e8] flex items-center justify-center mb-4 overflow-hidden">
      <div className="w-full h-full bg-gradient-to-br from-[#0A1F44] to-[#5BC0EB] flex items-center justify-center text-white font-bold text-2xl font-serif">
        SS
      </div>
    </div>
    <h3 className="text-sm font-bold text-school-blue leading-tight">{member.name}</h3>
    <p className="text-xs font-semibold mt-1" style={{ color: '#5BC0EB' }}>{member.position}</p>
    {member.subject && (
      <span className="mt-2 inline-block bg-blue-50 text-school-blue text-xs font-medium px-3 py-1 rounded-full">
        {member.subject}
      </span>
    )}
  </div>
);

export const Staff = () => {
  const [activeCategory, setActiveCategory] = React.useState('Leadership');
  const filtered = staffData.filter(m => m.category === activeCategory);

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: '#f0f6fa' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-school-blue">Our Staff</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Meet the dedicated educators and support staff who make Sidinane S.S.S. thrive every day.</p>
          <p className="text-sm text-gray-400 mt-2 italic">Updated with the 2026 HR staff list.</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold border-2 transition-all ${activeCategory === cat ? 'bg-school-blue text-white border-school-blue' : 'bg-white text-school-blue border-school-blue hover:bg-blue-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((member, i) => <div key={i}><StaffCard member={member} /></div>)}
        </div>
      </div>
    </div>
  );
};
