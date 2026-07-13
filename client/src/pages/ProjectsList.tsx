import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Code2, ArrowRight, Layers } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Loader from '../components/Loader';

interface Project {
  _id: string;
  title: string;
  description: string;
  level: string;
  technologies: string[];
  screenshots: string[];
  steps: string[];
}

export const ProjectsList: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/projects`);
        setProjects(res.data);
      } catch (err) {
        const mockProjects = [
          {
            _id: '1',
            title: "Intégration d'une Maquette de Portfolio Apple Style",
            description: "Créer un portfolio développeur interactif et ultra-premium inspiré du design minimaliste d'Apple.",
            level: "débutant",
            technologies: ["HTML5", "CSS3", "Framer Motion"],
            screenshots: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"],
            steps: ["Axe global", "Glassmorphism", "Animations Framer Motion"]
          }
        ];
        setProjects(mockProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-black items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black text-white font-content">
      <Sidebar />

      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <header className="mb-12">
          <span className="text-apple-blue font-bold text-xs tracking-widest uppercase flex items-center gap-1.5 mb-2">
            <Code2 className="w-4 h-4" /> Projets Pratiques
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">Projets du Programme</h1>
          <p className="text-apple-gray text-sm font-light mt-2">Mettez vos connaissances en pratique avec de véritables projets professionnels.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <Card key={proj._id} className="flex flex-col h-full justify-between overflow-hidden p-6">
              <div>
                {proj.screenshots?.[0] && (
                  <img 
                    src={proj.screenshots[0]} 
                    alt={proj.title} 
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                )}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] bg-white/5 text-apple-gray px-2 py-0.5 rounded uppercase font-medium">
                    {proj.level}
                  </span>
                </div>
                <h3 className="font-extrabold text-xl text-white mb-2">{proj.title}</h3>
                <p className="text-sm text-apple-gray font-light mb-4 line-clamp-3 leading-relaxed">{proj.description}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-apple-blue/10 text-apple-blue text-[10px] font-bold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-xs text-apple-gray font-light flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-apple-blue" /> {proj.steps.length} étapes guidées
                </span>
                <button className="flex items-center gap-1 text-xs text-apple-blue font-bold hover:text-white transition-colors">
                  <span>Commencer le projet</span> <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
};
export default ProjectsList;
