import { useEffect, useRef, useState } from "react";
import { Briefcase } from "lucide-react";

const WorkExperience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      company: "Tata Consultancy Services (TCS)",
      role: "Software Developer",
      duration: "July 2021 – Present",
      projects: [
        "Developed responsive airline booking dashboards with reusable React components.",
        "Built pension project UIs ensuring accessibility and high performance.",
      ],
      tech: ["React", "TypeScript", "Redux", "SCSS", "REST APIs"],
      gradient: "from-cyan-400 to-blue-500",
    },
    {
      company: "Tata Consultancy Services (TCS)",
      role: "Software Developer",
      duration: "Jun 2022 – Dec 2023",
      projects: [
        "Created an internal portfolio system for cross-team project showcasing.",
        "Integrated secure APIs and optimized front-end state management.",
      ],
      tech: ["React", "Node.js", "MongoDB", "Tailwind", "Express"],
      gradient: "from-blue-500 to-indigo-500",
    },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-slate-950"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            My professional journey as a frontend developer building scalable
            and engaging web applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 transform -translate-x-1/2 h-full w-[3px] bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent rounded-full"></div>

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={index}
                className={`mb-16 flex flex-col md:flex-row items-center ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                } relative transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-x-0"
                    : isLeft
                    ? "opacity-0 -translate-x-10"
                    : "opacity-0 translate-x-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Connector dot */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 z-20 w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br ${exp.gradient} shadow-lg`}
                >
                  <Briefcase size={16} className="text-white" />
                </div>

                {/* Timeline Card */}
                <div
                  className={`w-full md:w-[48%] bg-slate-900/60 border border-slate-800 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500 ${
                    isLeft ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"
                  }`}
                >
                  <h3 className="text-2xl font-semibold text-white mb-1">
                    {exp.role}
                  </h3>
                  <h4 className="text-cyan-400 text-lg mb-2">
                    {exp.company}
                  </h4>
                  <p className="text-slate-400 text-sm mb-4">{exp.duration}</p>

                  <ul className="list-disc list-inside text-slate-400 space-y-2 mb-4">
                    {exp.projects.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-slate-800/80 text-cyan-400 rounded-full border border-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
