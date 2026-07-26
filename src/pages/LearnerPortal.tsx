import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, LogOut, Search, Lock } from 'lucide-react';
import { getLearnerDocs, validateParentLogin, setParentPassword } from '../admin/utils/storage';

export const LearnerPortal = () => {
  const navigate = useNavigate();

  const studentNumber = useMemo(() => {
    return sessionStorage.getItem('sid_learner_portal_student_number') || '';
  }, []);

  const [search, setSearch] = useState('');
  const [docs, setDocs] = useState(getLearnerDocs(studentNumber));
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState('');

  useEffect(() => {
    if (!studentNumber) navigate('/learner/login');
  }, [studentNumber, navigate]);

  useEffect(() => {
    if (studentNumber) setDocs(getLearnerDocs(studentNumber));
  }, [studentNumber]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return docs;
    return docs.filter((d) =>
      `${d.title} ${d.category} ${d.year || ''} ${d.term || ''}`.toLowerCase().includes(q)
    );
  }, [docs, search]);

  const logout = () => {
    sessionStorage.removeItem('sid_learner_portal_student_number');
    navigate('/learner/login');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg('');

    if (newPassword.length < 6) {
      setPasswordMsg('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg('Passwords do not match.');
      return;
    }

    const valid = await validateParentLogin(studentNumber, oldPassword);
    if (!valid) {
      setPasswordMsg('Current password is incorrect.');
      return;
    }

    await setParentPassword(studentNumber, newPassword);
    setPasswordMsg('Password updated successfully.');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowChangePassword(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-school-blue text-white">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo/slogo.png"
              alt=""
              className="w-10 h-10 object-contain rounded-full bg-white p-1"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div>
              <div className="text-sm text-white/80">Learner Portal</div>
              <div className="text-2xl font-bold">Admission No: {studentNumber}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowChangePassword((s) => !s)}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-xl font-semibold"
            >
              <Lock size={18} /> Change Password
            </button>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-xl font-semibold"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </div>

      {showChangePassword && (
        <div className="max-w-6xl mx-auto px-4 pt-6">
          <form
            onSubmit={handleChangePassword}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm max-w-lg"
          >
            <h2 className="text-lg font-bold text-school-blue mb-4">Change Password</h2>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="Current password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            {passwordMsg && <p className="text-sm mb-4 text-amber-600">{passwordMsg}</p>}
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-school-blue text-white px-4 py-2 rounded-lg text-sm font-bold"
              >
                Update Password
              </button>
              <button
                type="button"
                onClick={() => setShowChangePassword(false)}
                className="text-gray-500 text-sm px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-900">My learner documents</h1>
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-school-blue/20"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center">
            <FileText size={48} className="mx-auto mb-4 text-gray-300" />
            <div className="font-bold text-gray-800">No documents available</div>
            <div className="text-sm text-gray-500 mt-1">
              When the school uploads your learner letters or reports, they will appear here.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((d) => (
              <a
                key={d.id}
                href={d.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="font-bold text-gray-900">{d.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {d.category}
                  {d.year ? ` • ${d.year}` : ''}
                  {d.term ? ` • ${d.term}` : ''}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
