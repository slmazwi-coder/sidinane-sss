import React from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, Lock, ArrowRight } from 'lucide-react';

export const ParentLanding = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-school-blue text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 text-center">
          <img
            src="/assets/logo/slogo.png"
            alt="Sidinane S.S.S."
            className="w-20 h-20 mx-auto mb-6 object-contain rounded-full bg-white p-2"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Parent Portal</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Secure access to your child's school letters, reports and other documents.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/parent/login"
              className="inline-flex items-center gap-2 bg-white text-school-blue px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors"
            >
              Sign In <ArrowRight size={18} />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors"
            >
              Back to website
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-50 text-school-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">For Parents & Guardians</h3>
            <p className="text-sm text-gray-600">
              View information and documents for your child only.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-50 text-school-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Letters & Reports</h3>
            <p className="text-sm text-gray-600">
              Download official letters, term reports and assessments uploaded by the school.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-50 text-school-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Access</h3>
            <p className="text-sm text-gray-600">
              Log in with your child's admission number and ID number, then change your password.
            </p>
          </div>
        </div>

        <div className="mt-10 bg-white rounded-2xl p-6 md:p-8 border border-gray-100">
          <h2 className="text-xl font-bold text-school-blue mb-3">How to log in</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 text-sm md:text-base">
            <li>Click <strong>Sign In</strong> above.</li>
            <li>Enter your child's learner admission number.</li>
            <li>For your first visit, use the learner's ID number as the password.</li>
            <li>You can change your password at any time from the portal.</li>
          </ol>
          <p className="mt-4 text-sm text-gray-500">
            If you have trouble logging in, please contact the school office.
          </p>
        </div>
      </div>
    </div>
  );
};
