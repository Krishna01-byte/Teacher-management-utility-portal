"use client";
import { useState } from "react";

export default function ResourceSharing() {
  const [resources, setResources] = useState([
    { type: "file", name: "Lesson Plan.pdf", url: "#" },
    { type: "link", name: "Math Video", url: "https://youtube.com/example" },
    { type: "note", name: "Exam tips", url: "#" },
  ]);
  const [newResource, setNewResource] = useState({ type: "file", name: "", url: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewResource({ ...newResource, [e.target.name]: e.target.value });
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setResources([...resources, newResource]);
    setNewResource({ type: "file", name: "", url: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-4">Resource Sharing</h1>
          <p className="text-lg text-blue-800 mb-8">Share teaching materials and collaborate with fellow educators.</p>
          <form onSubmit={handleAdd} className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-blue-900 font-medium mb-2">Type</label>
              <select name="type" value={newResource.type} onChange={handleChange} className="w-full p-3 border-2 border-blue-100 rounded-lg">
                <option value="file">File</option>
                <option value="link">Link</option>
                <option value="note">Note</option>
              </select>
            </div>
            <div>
              <label className="block text-blue-900 font-medium mb-2">Name</label>
              <input name="name" value={newResource.name} onChange={handleChange} className="w-full p-3 border-2 border-blue-100 rounded-lg" required />
            </div>
            <div>
              <label className="block text-blue-900 font-medium mb-2">URL</label>
              <input name="url" value={newResource.url} onChange={handleChange} className="w-full p-3 border-2 border-blue-100 rounded-lg" required />
            </div>
            <button type="submit" className="bg-blue-800 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-900 shadow-lg md:col-span-3">Add Resource</button>
          </form>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((res, idx) => (
              <div key={idx} className="bg-blue-50 rounded-lg shadow p-6 flex flex-col gap-2">
                <span className="font-semibold text-blue-900">{res.type.charAt(0).toUpperCase() + res.type.slice(1)}</span>
                <span className="text-blue-800">{res.name}</span>
                {res.type === "link" ? (
                  <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">Open Link</a>
                ) : res.type === "file" ? (
                  <a href={res.url} className="text-blue-700 underline">Download</a>
                ) : (
                  <span className="text-blue-700">{res.url}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}