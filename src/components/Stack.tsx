"use client";

import { useMemo, useState } from "react";
import { projectsData } from "@/lib/projects";
import { Decrypt } from "./Decrypt";

const groups = [
  {
    title: "Backend & data",
    skills: [
      "Node.js",
      "Express",
      "Spring Boot",
      "Django",
      ".NET / ASP.NET",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQL Server",
      "Redis",
    ],
  },
  {
    title: "Interface",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "React Native",
      "HTML / CSS",
    ],
  },
  {
    title: "Cloud & security",
    skills: [
      "AWS",
      "Docker",
      "CI/CD",
      "Nginx",
      "PM2",
      "JWT",
      "OAuth 2.0",
      "Auth0",
      "SSL / TLS",
    ],
  },
  {
    title: "Languages",
    skills: ["TypeScript", "Python", "Java", "C#", "SQL"],
  },
];

// Map a displayed skill to the tags used in project data.
const aliases: Record<string, string[]> = {
  ".NET / ASP.NET": ["ASP.NET MVC", "Entity Framework", "Razor"],
  AWS: ["AWS", "AWS EC2"],
  "SSL / TLS": ["SSL/TLS"],
  JavaScript: ["JavaScript", "Leaflet.js", "Geolocation API"],
  Python: ["Python", "Django"],
  Java: ["Java", "Spring Boot"],
  "C#": ["C#", "ASP.NET MVC"],
  SQL: ["PostgreSQL", "SQL Server"],
};

function projectsFor(skill: string) {
  const tags = aliases[skill] ?? [skill];
  return projectsData.filter((project) =>
    project.techStack.some((tech) => tags.includes(tech)),
  );
}

export default function Stack() {
  const [selected, setSelected] = useState("Node.js");
  const matches = useMemo(() => projectsFor(selected), [selected]);
  const group = groups.find((g) => g.skills.includes(selected));

  return (
    <section id="stack" className="section caps">
      <div className="shell">
        <header className="section-head section-head-split" data-reveal>
          <div>
            <p className="kicker">
              <Decrypt text="Stack" />
            </p>
            <h2 className="display">
              The tools,
              <br />
              <em>and where I&apos;ve used them.</em>
            </h2>
          </div>
          <p className="section-intro">
            Pick a technology to see which of my projects use it.
          </p>
        </header>

        <div className="caps-layout">
          <div className="caps-groups" data-reveal>
            {groups.map(({ title, skills }) => (
              <div className="caps-group" key={title}>
                <h3>{title}</h3>
                <div className="caps-skills" role="group" aria-label={title}>
                  {skills.map((skill) => {
                    const count = projectsFor(skill).length;
                    return (
                      <button
                        key={`${title}-${skill}`}
                        className="skill"
                        aria-pressed={selected === skill}
                        onClick={() => setSelected(skill)}
                        onMouseEnter={() => setSelected(skill)}
                        onFocus={() => setSelected(skill)}
                      >
                        {skill}
                        {count > 0 && <sup>{count}</sup>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <aside className="caps-readout" aria-live="polite" data-reveal>
            <span className="readout-group">{group?.title}</span>
            <p className="readout-skill" key={selected}>
              {selected}
            </p>
            <p className="readout-count">
              {matches.length
                ? `Used in ${matches.length} project${matches.length === 1 ? "" : "s"}`
                : "Used in coursework and client work"}
            </p>
            <ul className="readout-list">
              {matches.map((project) => (
                <li key={project.id}>
                  <span>{project.title}</span>
                  <span>
                    {project.type === "Freelance" ? "Client" : project.type}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
