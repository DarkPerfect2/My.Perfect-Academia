import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Loader from '../components/Loader';

interface Chapter {
  _id: string;
  title: string;
}

interface Formation {
  _id: string;
  title: string;
  description: string;
  cover: string;
  level: string;
  category: string;
  chapters: Chapter[];
  duration: number;
}

export const CoursesList: React.FC = () => {
  const navigate = useNavigate();
  const [formations, setFormations] = useState<Formation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFormations = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/formations`);
        setFormations(res.data);
      } catch (err) {
        const mockFormations = [
          {
            _id: '1',
            title: "Formation Développeur Web Junior",
            description: "Devenez un développeur web complet en partant de zéro. Apprenez HTML5, CSS3, JavaScript, React et Node.js.",
            cover: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
            level: "débutant",
            category: "Frontend",
            duration: 45,
            chapters: [{ _id: 'ch1', title: "Bases du Développement Web" }]
          }
        ];
        setFormations(mockFormations);
      } finally {
        setLoading(false);
      }
    };

    fetchFormations();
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
            <BookOpen className="w-4 h-4" /> Formations
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">Catalogue de Cours</h1>
          <p className="text-apple-gray text-sm font-light mt-2">Suivez nos parcours complets pour devenir un dev accompli.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {formations.map((form) => (
            <Card key={form._id} className="flex flex-col h-full justify-between overflow-hidden">
              <div>
                <img 
                  src={form.cover} 
                  alt={form.title} 
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] bg-apple-blue/15 text-apple-blue font-bold px-2 py-0.5 rounded uppercase">
                    {form.category}
                  </span>
                  <span className="text-[10px] bg-white/5 text-apple-gray px-2 py-0.5 rounded uppercase font-medium">
                    {form.level}
                  </span>
                </div>
                <h3 className="font-extrabold text-lg text-white mb-2 line-clamp-1">{form.title}</h3>
                <p className="text-sm text-apple-gray font-light line-clamp-2 leading-relaxed">{form.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-apple-gray font-medium font-mono">{form.duration} heures de cours</span>
                <button
                  onClick={() => navigate(`/courses/${form._id}`)}
                  className="flex items-center gap-1 text-xs text-apple-blue font-bold hover:text-white transition-colors"
                >
                  <span>Rejoindre</span> <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
};
export default CoursesList;
