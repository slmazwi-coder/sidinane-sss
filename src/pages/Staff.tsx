import React from 'react';
import { staffData, type StaffMember } from '../data/staff';

const categories = ['Management', 'Class Teachers', 'Subject Teachers', 'Support Staff'];

const getInitials = (name: string) => {
  const parts = name.split(' ').filter(Boolean);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return `${first}${last}`.toUpperCase() || 'SS';
};

const getRoleLabel = (member: StaffMember, activeCategory: string) => {
  if (activeCategory === 'Management') {
    if (member.position === 'Head of Department' && member.departmentHead) {
      return `Departmental Head — ${member.departmentHead}`;
    }
    return member.position;
  }
  if (activeCategory === 'Class Teachers') {
    return member.classTeacherFor
      ? `Class Teacher — Grade ${member.classTeacherFor}`
      : 'Class Teacher';
  }
  if (activeCategory === 'Subject Teachers') {
    return member.subject || 'Subject Teacher';
  }
  return member.position;
};

const classOrder = (cls?: string): number => {
  if (!cls) return 9999;
  const grade = parseInt(cls, 10) || 0;
  const base = cls.replace(/^\d+/, '');
  const letter = base[0] ?? 'Z';
  const num = base.length > 1 ? parseInt(base.slice(1), 10) || 0 : 0;
  const letterRank = letter.toUpperCase().charCodeAt(0) - 'A'.charCodeAt(0);
  return grade * 100 + letterRank * 10 + num;
};

const StaffCard = ({
  member,
  activeCategory,
}: {
  member: StaffMember;
  activeCategory: string;
}) => {
  const initials = getInitials(member.name);
  const role = getRoleLabel(member, activeCategory);

  return (
    <div className="h-full rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center p-6 text-center hover:-translate-y-1 bg-white border border-[#d6e5ef]">
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-4 overflow-hidden"
        style={{ background: '#f0f6fa', border: '3px solid #5BC0EB' }}
      >
        {member.image ? (
          <img
            src={`/assets/staff/${member.image}`}
            alt={member.name}
            className="w-full h-full object-cover"
            style={{ objectPosition: member.imgPosition || 'center center' }}
            loading="lazy"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0A1F44] to-[#5BC0EB] flex items-center justify-center text-white font-bold text-2xl font-serif">
            {initials}
          </div>
        )}
      </div>
      <h3 className="text-sm font-bold leading-tight text-school-blue">{member.name}</h3>
      {role && (
        <p className="text-xs font-semibold mt-1" style={{ color: '#5BC0EB' }}>
          {role}
        </p>
      )}
      {activeCategory === 'Subject Teachers' && member.subject && (
        <div
          className="mt-3 w-full text-xs font-medium px-2 py-2 rounded-md text-center leading-tight"
          style={{ background: '#f0f6fa', color: '#0A1F44', border: '1px solid #5BC0EB' }}
        >
          {member.subject}
        </div>
      )}
    </div>
  );
};

const managementRank = (member: StaffMember) => {
  if (member.position === 'Principal') return 0;
  if (member.position === 'Deputy Principal') return 1;
  if (member.position === 'Head of Department') return 2;
  return 3;
};

export const Staff = () => {
  const [activeCategory, setActiveCategory] = React.useState('Management');

  const filtered = React.useMemo(() => {
    const list = staffData.filter((m) => m.categories.includes(activeCategory));
    if (activeCategory === 'Management') {
      return [...list].sort((a, b) => managementRank(a) - managementRank(b) || a.name.localeCompare(b.name));
    }
    if (activeCategory === 'Class Teachers') {
      return [...list].sort((a, b) => classOrder(a.classTeacherFor) - classOrder(b.classTeacherFor) || a.name.localeCompare(b.name));
    }
    if (activeCategory === 'Support Staff') {
      return [...list].sort((a, b) => (a.supportOrder ?? 99) - (b.supportOrder ?? 99) || a.name.localeCompare(b.name));
    }
    if (activeCategory === 'Subject Teachers') {
      return [...list].sort((a, b) => {
        const rank = (m: StaffMember) => {
          if (m.categories.includes('Management')) return 0;
          if (m.categories.includes('Class Teachers')) return 1;
          return 2;
        };
        return rank(a) - rank(b) || a.name.localeCompare(b.name);
      });
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [activeCategory]);

  const counts = React.useMemo(
    () =>
      Object.fromEntries(
        categories.map((cat) => [cat, staffData.filter((m) => m.categories.includes(cat)).length])
      ),
    []
  );

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: '#f0f6fa' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-school-blue">Our Staff</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Meet the dedicated management, educators and support staff who make Sidinane S.S.S. thrive every day.
          </p>
          <p className="text-sm text-gray-400 mt-2 italic">Updated with the 2026 HR staff list.</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold border-2 transition-all flex items-center gap-2 ${
                activeCategory === cat
                  ? 'bg-school-blue text-white border-school-blue'
                  : 'bg-white text-school-blue border-school-blue hover:bg-blue-50'
              }`}
            >
              {cat}
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeCategory === cat ? 'bg-white/20 text-white' : 'bg-blue-50 text-school-blue'
                }`}
              >
                {counts[cat]}
              </span>
            </button>
          ))}
        </div>

        {activeCategory === 'Management' ? (
          <div className="flex flex-col items-center gap-5 max-w-2xl mx-auto">
            <div className="w-full max-w-[260px] h-full">
              <StaffCard member={filtered[0]} activeCategory={activeCategory} />
            </div>
            {filtered.length > 1 && (
              <div className="grid grid-cols-2 gap-5 w-full justify-items-center auto-rows-fr">
                {filtered.slice(1, 3).map((member) => (
                  <div key={member.name} className="w-full max-w-[260px] h-full">
                    <StaffCard member={member} activeCategory={activeCategory} />
                  </div>
                ))}
              </div>
            )}
            {filtered.length > 3 && (
              <div className="grid grid-cols-2 gap-5 w-full justify-items-center auto-rows-fr">
                {filtered.slice(3).map((member) => (
                  <div key={member.name} className="w-full max-w-[260px] h-full">
                    <StaffCard member={member} activeCategory={activeCategory} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 auto-rows-fr">
            {filtered.map((member) => (
              <div key={member.name} className="h-full">
                <StaffCard member={member} activeCategory={activeCategory} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
