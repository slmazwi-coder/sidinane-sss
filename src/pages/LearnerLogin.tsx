import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateParentLogin, getLearnerIdByStudentNumber } from '../admin/utils/storage';
import { Lock, ArrowLeft, Eye, EyeOff } from 'lucide-react';

export const LearnerLogin = () => {
  const [studentNumber, setStudentNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [hint, setHint] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setHint('');

    const sn = studentNumber.trim();
    const pw = password.trim();

    if (!sn || !pw) {
      setError('Please enter the learner admission number and password.');
      return;
    }

    const valid = await validateParentLogin(sn, pw);
    if (!valid) {
      const defaultPw = getLearnerIdByStudentNumber(sn);
      if (!defaultPw) {
        setError('No record found for this admission number. Please contact the school office.');
      } else {
        setError('Incorrect password.');
        setHint('First-time login? Use the learner ID number as the password.');
      }
      return;
    }

    sessionStorage.setItem('sid_learner_portal_student_number', sn);
    navigate('/learner');
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-700">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
          aria-label="Back to website"
        >
          <ArrowLeft size={16} /> Back to website
        </button>

        <div className="text-center mb-8">
          <img
            src="/assets/logo/slogo.png"
            alt="Sidinane S.S.S."
            className="w-16 h-16 mx-auto mb-4 object-contain rounded-full bg-white p-2"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <h1 className="text-2xl font-bold text-white">Learner Portal</h1>
          <p className="text-gray-400 text-sm mt-1">Parent access to learner letters and reports</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Learner admission number</label>
            <input
              value={studentNumber}
              onChange={(e) => {
                setStudentNumber(e.target.value);
                setError('');
                setHint('');
              }}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-school-blue focus:border-transparent"
              placeholder="e.g. 2027-000123"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                  setHint('');
                }}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-school-blue focus:border-transparent"
                placeholder="Default is the learner ID number"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error ? <p className="text-red-400 text-sm text-center">{error}</p> : null}
          {hint ? <p className="text-amber-400 text-sm text-center">{hint}</p> : null}

          <button
            type="submit"
            className="w-full bg-school-blue text-white py-3 rounded-xl font-bold hover:bg-[#133d58] transition-colors"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-8">
          If you cannot log in, please contact the school office.
        </p>
      </div>
    </div>
  );
};
