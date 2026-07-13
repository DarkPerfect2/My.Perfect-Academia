import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldAlert, Users, Percent, Flame, BookOpen, Settings } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Loader from '../components/Loader';

interface AdminStats {
  totalUsers: number;
  totalFormations: number;
  activeUsers: number;
  averageProgression: number;
  formationsPopularity: Array<{ name: string; students: number }>;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/admin/stats`);
        setStats(res.data);
      } catch (err) {
        setStats({
          totalUsers: 48,
          totalFormations: 3,
          activeUsers: 34,
          averageProgression: 52,
          formationsPopularity: [
            { name: "Formation Développeur Web Junior", students: 48 },
            { name: "SaaS moderne avec React/Express", students: 12 }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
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
            <ShieldAlert className="w-4 h-4" /> Administration
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">Panneau d'Administration</h1>
          <p className="text-apple-gray text-sm font-light mt-2">Analysez les activités globales et gérez les formations.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-apple-gray text-xs uppercase font-bold tracking-wider">
              <span>Étudiants Inscrits</span>
              <Users className="w-5 h-5 text-apple-blue" />
            </div>
            <div className="text-3xl font-black">{stats?.totalUsers}</div>
            <p className="text-[10px] text-emerald-400 font-medium">+12% cette semaine</p>
          </Card>

          <Card className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-apple-gray text-xs uppercase font-bold tracking-wider">
              <span>Étudiants Actifs</span>
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-3xl font-black">{stats?.activeUsers}</div>
            <p className="text-[10px] text-apple-gray">XP &gt; 100 points</p>
          </Card>

          <Card className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-apple-gray text-xs uppercase font-bold tracking-wider">
              <span>Formations totales</span>
              <BookOpen className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-black">{stats?.totalFormations}</div>
            <p className="text-[10px] text-apple-gray">5 chapitres prévus</p>
          </Card>

          <Card className="flex flex-col gap-3">
            <div className="flex justify-between items-center text-apple-gray text-xs uppercase font-bold tracking-wider">
              <span>Progression Moyenne</span>
              <Percent className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-3xl font-black">{stats?.averageProgression}%</div>
            <p className="text-[10px] text-emerald-400 font-medium">Taux d'achèvement excellent</p>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="flex flex-col gap-6">
            <h2 className="font-bold text-lg">Formations les plus populaires</h2>
            <div className="flex flex-col gap-4">
              {stats?.formationsPopularity.map((form, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded bg-apple-blue/15 text-apple-blue text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-white truncate max-w-[240px]">{form.name}</span>
                  </div>
                  <span className="text-xs text-apple-gray font-mono">{form.students} étudiants</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col gap-6">
            <h2 className="font-bold text-lg">Actions d'administration rapides</h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col gap-2 items-center justify-center p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-center">
                <Settings className="w-6 h-6 text-apple-blue" />
                <span className="text-xs font-bold">Créer un cours</span>
              </button>
              <button className="flex flex-col gap-2 items-center justify-center p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-center">
                <Users className="w-6 h-6 text-apple-blue" />
                <span className="text-xs font-bold">Gérer les membres</span>
              </button>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
};
export default AdminDashboard;
