import { ExternalLink, Github } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const projects = [
    {
      title: 'DevConnect – A Cross-Site Portfolio Sharing Platform',
      description: `DevConnect is a modern web application that enables developers to create and showcase interactive portfolios across multiple platforms.
Users can share their projects, add detailed descriptions, titles, tech stacks, and live demos, and connect their profiles to other platforms like GitHub or LinkedIn.`,
      tags: ['React', 'Node.js', 'MongoDB', 'Express','tailwind'],
      gradient: 'from-cyan-500 to-blue-600',
      github:"https://github.com/monoramdas/dev-portfolio",
      liveLink:"https://dev-portfolio-pink.vercel.app/",
    },
    // {
    //   title: 'Task Management App',
    //   description: 'Collaborative project management tool with real-time updates and team collaboration features.',
    //   tags: ['TypeScript', 'React', 'PostgreSQL', 'WebSocket'],
    //   gradient: 'from-blue-500 to-indigo-600',
    // },
    // {
    //   title: 'Analytics Dashboard',
    //   description: 'Data visualization platform with interactive charts and real-time metrics tracking.',
    //   tags: ['React', 'D3.js', 'GraphQL', 'Redis'],
    //   gradient: 'from-teal-500 to-cyan-600',
    // },
    // {
    //   title: 'Social Media App',
    //   description: 'Modern social networking platform with content sharing and engagement features.',
    //   tags: ['React Native', 'Firebase', 'Redux', 'Cloud Functions'],
    //   gradient: 'from-emerald-500 to-teal-600',
    // },
    // {
    //   title: 'AI Content Generator',
    //   description: 'ML-powered content creation tool with natural language processing capabilities.',
    //   tags: ['Python', 'React', 'TensorFlow', 'FastAPI'],
    //   gradient: 'from-blue-600 to-cyan-500',
    // },
    // {
    //   title: 'Real Estate Portal',
    //   description: 'Property listing platform with advanced search, filters, and virtual tour integration.',
    //   tags: ['Next.js', 'Prisma', 'PostgreSQL', 'AWS'],
    //   gradient: 'from-cyan-600 to-blue-700',
    // },
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-950"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A selection of my recent work showcasing diverse technical skills and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

              <div className="p-6 relative z-10">
                <div className="mb-4">
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-sm bg-slate-800/80 text-cyan-400 rounded-full border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project?.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github size={20} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project?.liveLink}
                    target="_blank"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
