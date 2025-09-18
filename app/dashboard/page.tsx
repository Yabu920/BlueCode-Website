"use client";

import { useEffect, useState } from "react";

interface Project {
  _id: string;
  title: string;
  type: string;
  tech: string[];
  description: string;
  category: string;
  year: string;
  image: string | null;
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      {projects.length === 0 ? (
        <p>No projects yet. Go to Add Project to start.</p>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <div key={project._id} className="p-4 border rounded">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="text-gray-600">{project.description}</p>
              <p className="text-sm text-gray-500">{project.type} | {project.year}</p>
              <p className="text-sm text-gray-500">Tech: {project.tech.join(", ")}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
