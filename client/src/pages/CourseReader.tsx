import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, CheckCircle, PlayCircle, BookOpen, AlertCircle, Award } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';
import CodeBlock from '../components/CodeBlock';
import Loader from '../components/Loader';

interface Lesson {
  _id: string;
  title: string;
  content: string;
  codeExamples: string[];
  resources: string[];
  order: number;
}

interface Chapter {
  _id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

interface Formation {
  _id: string;
  title: string;
  description: string;
  cover: string;
  chapters: Chapter[];
}

export const CourseReader: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [formation, setFormation] = useState<Formation | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/formations/${courseId || ''}`);
        setFormation(res.data);
        if (res.data.chapters?.[0]?.lessons?.[0]) {
          setActiveLesson(res.data.chapters[0].lessons[0]);
        }
      } catch (err) {
        const mockFormation: Formation = {
          _id: courseId || '1',
          title: "Formation Développeur Web Junior",
          description: "Devenez un développeur web complet en partant de zéro. Apprenez HTML5, CSS3, JavaScript, React et Node.js.",
          cover: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
          chapters: [
            {
              _id: 'ch1',
              title: "Bases du Développement Web",
              description: "Maîtriser les briques de base d'Internet : HTML5 et CSS3.",
              order: 1,
              lessons: [
                {
                  _id: 'l1',
                  title: "Introduction au HTML5",
                  content: "Le HTML5 est le squelette de toute page web moderne. Nous allons découvrir les balises fondamentales comme header, section, footer et div. Nous allons également apprendre à structurer correctement un document pour le référencement naturel (SEO).",
                  codeExamples: ["<!DOCTYPE html>\n<html>\n<head>\n  <title>Ma Page</title>\n</head>\n<body>\n  <header>\n    <h1>Bienvenue sur Perfect|Academia !</h1>\n  </header>\n</body>\n</html>"],
                  resources: ["Spécification HTML5 - w3.org", "MDN Web Docs - HTML5 basics"],
                  order: 1
                },
                {
                  _id: 'l2',
                  title: "Introduction aux sélecteurs CSS3",
                  content: "CSS permet de styliser les pages web. Nous allons apprendre à utiliser les classes, les identifiants, les sélecteurs imbriqués, et à intégrer TailwindCSS dans notre projet pour accélérer le développement d'interfaces premium.",
                  codeExamples: ["body {\n  background-color: #000000;\n  color: #f5f5f7;\n  font-family: 'Libre Franklin', sans-serif;\n}\nh1 {\n  color: #2997ff;\n}"],
                  resources: ["MDN Web Docs - CSS Selectors", "TailwindCSS Documentation"],
                  order: 2
                }
              ]
            }
          ]
        };
        setFormation(mockFormation);
        if (mockFormation.chapters[0].lessons[0]) {
          setActiveLesson(mockFormation.chapters[0].lessons[0]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  const toggleComplete = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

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

      <main className="flex-grow p-8 md:p-12 overflow-y-auto flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-80 shrink-0 flex flex-col gap-6">
          <button 
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 text-apple-gray hover:text-white transition-colors text-sm font-medium self-start"
          >
            <ArrowLeft className="w-4 h-4" /> Retour aux formations
          </button>

          <div className="glass-panel p-6 rounded-3xl border border-white/10">
            <h2 className="font-bold text-xl text-white mb-4 line-clamp-2">{formation?.title}</h2>
            <div className="h-[1px] bg-white/10 my-4" />
            
            <div className="flex flex-col gap-6">
              {formation?.chapters.map((chapter) => (
                <div key={chapter._id} className="flex flex-col gap-3">
                  <h3 className="text-xs font-bold text-apple-blue tracking-wider uppercase">{chapter.title}</h3>
                  <div className="flex flex-col gap-1.5">
                    {chapter.lessons.map((lesson) => {
                      const isActive = activeLesson?._id === lesson._id;
                      const isDone = completedLessons.includes(lesson._id);
                      return (
                        <button
                          key={lesson._id}
                          onClick={() => setActiveLesson(lesson)}
                          className={`flex items-center justify-between text-left px-4 py-3 rounded-xl text-xs font-medium transition-all ${
                            isActive 
                              ? 'bg-apple-blue text-white' 
                              : 'text-apple-gray hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            {isDone ? (
                              <CheckCircle className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                            ) : (
                              <PlayCircle className="w-4 h-4 shrink-0" />
                            )}
                            <span className="truncate">{lesson.title}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-grow">
          {activeLesson ? (
            <div className="flex flex-col gap-6">
              <div className="glass-panel p-8 rounded-3xl border border-white/10 bg-glass-gradient">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-xs text-apple-blue font-bold tracking-widest uppercase flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Leçon active
                  </span>
                  <Button
                    variant={completedLessons.includes(activeLesson._id) ? "glass" : "primary"}
                    size="sm"
                    onClick={() => toggleComplete(activeLesson._id)}
                  >
                    {completedLessons.includes(activeLesson._id) ? "Complété ✓" : "Marquer comme terminé"}
                  </Button>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6">
                  {activeLesson.title}
                </h1>

                <p className="text-apple-gray font-light text-base leading-relaxed whitespace-pre-line mb-8">
                  {activeLesson.content}
                </p>

                {activeLesson.codeExamples && activeLesson.codeExamples.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Exemple de Code</h3>
                    {activeLesson.codeExamples.map((code, idx) => (
                      <CodeBlock key={idx} code={code} language="html" />
                    ))}
                  </div>
                )}
              </div>

              {activeLesson.resources && activeLesson.resources.length > 0 && (
                <div className="glass-panel p-6 rounded-3xl border border-white/10">
                  <h3 className="font-bold text-white text-base mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-apple-blue" /> Ressources supplémentaires
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {activeLesson.resources.map((res, i) => (
                      <li key={i} className="text-sm text-apple-gray font-light hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                        <Award className="w-4 h-4 text-apple-blue" /> {res}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-[300px]">
              <p className="text-apple-gray">Sélectionnez une leçon pour commencer à apprendre.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
export default CourseReader;
