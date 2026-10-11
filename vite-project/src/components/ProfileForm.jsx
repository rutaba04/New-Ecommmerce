export default function ProfileForm({ profile, setProfile, onMatch }) {
  return (
    <form onSubmit={onMatch} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
        <input
          type="text"
          required
          placeholder="e.g. Rutaba"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Current GPA</label>
        <input
          type="number"
          step="0.01"
          max="4.0"
          required
          placeholder="e.g. 3.5"
          value={profile.gpa}
          onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Field of Study</label>
        <select
          value={profile.field}
          onChange={(e) => setProfile({ ...profile, field: e.target.value })}
          className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Computer Science">Computer Science</option>
          <option value="Software Engineering">Software Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="Any">Any Field</option>
        </select>
      </div>
      <div className="md:col-span-3">
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-medium py-2.5 rounded-lg hover:bg-indigo-700 transition"
        >
          Find Matching Scholarships
        </button>
      </div>
    </form>
  );
}