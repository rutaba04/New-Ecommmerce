export default function ScholarshipCard({ scholarship }) {
  return (
    <div className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all relative overflow-hidden group">
      {/* Subtle left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500 group-hover:bg-emerald-600 transition-colors"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3 pl-2">
        <div>
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg mb-2">
            {scholarship.field}
          </span>
          <h4 className="text-lg font-bold text-slate-800">{scholarship.title}</h4>
        </div>
        <div className="text-left md:text-right pl-2 md:pl-0">
          <span className="text-2xl font-black text-emerald-600">{scholarship.amount}</span>
          <p className="text-xs text-slate-400 mt-0.5">Deadline: {scholarship.deadline}</p>
        </div>
      </div>

      <p className="text-slate-600 text-sm mb-4 pl-2">{scholarship.description}</p>

      <div className="border-t border-slate-100 pt-3 pl-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {scholarship.requirements.map((req, index) => (
            <span key={index} className="px-2.5 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-md border border-slate-200">
              ✓ {req}
            </span>
          ))}
        </div>
        <button
          onClick={() => alert(`Application process started for: ${scholarship.title}`)}
          className="px-4 py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-bold rounded-xl transition-all border border-emerald-200 hover:border-transparent"
        >
          Apply Now →
        </button>
      </div>
    </div>
  );
}