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
  if (activeCategory === 'Management') return member.position;
  if (activeCategory === 'Class Teachers') return 'Class Teacher';
  if (activeCategory === 'Subject Teachers') return member.subject || 'Subject Teacher';
  return member.position;
};

const StaffCard = ({
  member,
  activeCategory,
  size = 'default',
}: {
  member: StaffMember;
  activeCategory: string;
  size?: 'large' | 'default';
}) => {
  const imageSize = size === 'large' ? 'w-40 h-40 md:w-48 md:h-48' : 'w-28 h-28';
  const initials = getInitials(member.name);
  const role = getRoleLabel(member, activeCategory);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center p-6 text-center border border-[#d6e5ef] hover:-translate-y-1">
      <div
        className={`${imageSize} rounded-full bg-blue-50 border-4 border-[#b8d4e8] flex items-center justify-center mb-4 overflow-hidden`}
      >
        {member.image ? (
          <img
            src={`/assets/staff/${member.image}`}
            alt={member.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0A1F44] to-[#5BC0EB] flex items-center justify-center text-white font-bold text-2xl font-serif">
            {initials}
          </div>
        )}
      </div>
      <h3 className="text-sm font-bold text-school-blue leading-tight">{member.name}</h3>
      <p className="text-xs font-semibold mt-1" style={{ color: '#5BC0EB' }}>
        {role}
      </p>
      {member.departmentHead && activeCategory === 'Management' && (
        <span className="mt-2 inline-block bg-blue-50 text-school-blue text-xs font-medium px-3 py-1 rounded-full">
          {member.departmentHead}
        </span>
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
  const filtered = staffData.filter((m) => m.categories.includes(activeCategory));

  const counts = Object.fromEntries(
    categories.map((cat) => [cat, staffData.filter((m) => m.categories.includes(cat)).length])
  );

  const management = filtered
    .filter((m) => activeCategory === 'Management')
    .sort((a, b) => managementRank(a) - managementRank(b) || a.name.localeCompare(b.name));

  const principal = management.find((m) => m.position === 'Principal');
  const deputies = management.filter((m) => m.position === 'Deputy Principal');
  const heads = management.filter((m) => m.position === 'Head of Department');

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: '#f0f6fa' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-3 text-school-blue">Our Staff</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Meet the dedicated educators and support staff who make Sidinane S.S.S. thrive every day.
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
          <div className="space-y-10">
            {principal && (
              <div className="flex justify-center">
                <div className="w-full max-w-xs">
                  <StaffCard member={principal} activeCategory={activeCategory} size="large" />
                </div>
              </div>
            )}

            {deputies.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {deputies.map((m) => (
                  <div key={m.name}>
                    <StaffCard member={m} activeCategory={activeCategory} />
                  </div>
                ))}
              </div>
            )}

            {heads.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {heads.map((m) => (
                  <div key={m.name}>
                    <StaffCard member={m} activeCategory={activeCategory} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((member) => (
              <div key={member.name}>
                <StaffCard member={member} activeCategory={activeCategory} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
