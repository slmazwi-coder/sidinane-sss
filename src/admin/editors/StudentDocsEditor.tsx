import React, { useMemo, useState } from 'react';
import { Upload, FileText, Trash2, ShieldCheck } from 'lucide-react';
import { getLearnerDocs, setLearnerDocs, type LearnerDoc } from '../utils/storage';

// NOTE:
// This is a UI demo that stores documents as DataURLs in browser storage.
// For real security, this must upload to private storage with server-side auth.

function generateId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export const StudentDocsEditor = () => {
  const [studentNumber, setStudentNumber] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Report');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [term, setTerm] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileDataUrl, setFileDataUrl] = useState('');
  const [previewDocs, setPreviewDocs] = useState<LearnerDoc[]>([]);

  const canUpload = studentNumber.trim() && title.trim() && fileDataUrl;

  const loadPreview = () => {
    setPreviewDocs(getLearnerDocs(studentNumber.trim()));
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    setFileName(file.name);
    setFileDataUrl(dataUrl);
  };

  const upload = () => {
    const sn = studentNumber.trim();
    const docs = getLearnerDocs(sn);

    const doc: LearnerDoc = {
      id: generateId(),
      studentNumber: sn,
      title: title.trim(),
      category,
      year,
      term,
      fileName,
      fileUrl: fileDataUrl,
      createdAt: new Date().toISOString(),
    };

    const updated = [doc, ...docs];
    setLearnerDocs(sn, updated);
    setPreviewDocs(updated);

    setTitle('');
    setTerm('');
    setFileName('');
    setFileDataUrl('');
  };

  const remove = (id: string) => {
    const sn = studentNumber.trim();
    const docs = getLearnerDocs(sn);
    const updated = docs.filter((d) => d.id !== id);
    setLearnerDocs(sn, updated);
    setPreviewDocs(updated);
  };

  const docsForStudent = useMemo(() => previewDocs, [previewDocs]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Learner documents</h1>
          <p className="text-gray-400 text-sm">Upload learner letters, reports and assessments per admission number.</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          <ShieldCheck size={12} className="text-green-500" /> Demo mode (local browser storage)
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Learner admission number</label>
            <input
              value={studentNumber}
              onChange={(e) => setStudentNumber(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white"
              placeholder="e.g. 2027-000123"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white"
              placeholder="e.g. Term 1 Report / Absence Letter"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white"
            >
              <option>Report</option>
              <option>Letter</option>
              <option>Assessment</option>
              <option>Homework</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Year</label>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white"
              placeholder="2026"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Term</label>
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 text-white"
              placeholder="Term 1"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">File</label>
            <label className="flex items-center gap-2 bg-gray-700 border border-gray-600 rounded-xl px-4 py-2 cursor-pointer hover:bg-gray-600 text-white">
              <Upload size={16} /> {fileName || 'Choose file...'}
              <input type="file" accept="application/pdf,image/*" onChange={onFile} className="hidden" />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={upload}
            disabled={!canUpload}
            className="bg-school-blue text-white px-6 py-2 rounded-xl font-medium hover:bg-green-800 disabled:opacity-50"
          >
            Upload
          </button>
          <button
            onClick={loadPreview}
            disabled={!studentNumber.trim()}
            className="bg-gray-700 hover:bg-gray-600 border border-gray-600 text-white px-6 py-2 rounded-xl font-medium disabled:opacity-50"
          >
            Load learner documents
          </button>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <FileText size={18} className="text-blue-400" /> Documents
        </h2>

        {docsForStudent.length === 0 ? (
          <div className="text-gray-500 text-sm">No documents loaded.</div>
        ) : (
          <div className="space-y-2">
            {docsForStudent.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-3 bg-gray-900/40 border border-gray-700 rounded-xl px-3 py-2">
                <div className="min-w-0">
                  <div className="text-sm text-white font-semibold truncate">{d.title}</div>
                  <div className="text-xs text-gray-400 truncate">{d.category} • {d.year}{d.term ? ` • ${d.term}` : ''} • {d.fileName}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={d.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg"
                  >
                    View
                  </a>
                  <button
                    onClick={() => remove(d.id)}
                    className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-red-400"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
