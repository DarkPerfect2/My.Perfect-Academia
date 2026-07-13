import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useUser } from '@clerk/clerk-react';
import { Award, Zap, Flame, Trophy, BookOpen, Star, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import ProgressBar from '../components/ProgressBar';
import Card from '../components/Card';
import Loader from '../components/Loader';

interface UserProfile {
  name: string;
  xp: number;
  badges: string[];
  streak: number;
  progression: Record<string, number>;
}

export const Dashboard: React.FC = () => {
  const { user } = useUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/users/profile`, {
          headers: {
            Authorization: `Bearer placeholder_token`
          }
        });
        setProfile(res.data);
      } catch (err) {
        setProfile({
          name: user?.fullName || 'Étudiant Passionné',
          xp: 1250,
          badges: ['Bienvenue', 'As du Code', 'Pionnier'],
          streak: 4,
          progression: { '1': 65 }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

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
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div>
            <span className="text-apple-blue font-bold text-xs tracking-widest uppercase flex items-center gap-1.5 mb-2">
              <Sparkles className="w-4 h-4" /> Espace Apprenant
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight">
              Bonjour, {profile?.name.split(' ')[0]}
            </h1>
            <p className="text-apple-gray text-sm font-light mt-2">
              Prêt à continuer votre voyage pour devenir un dev parfait ?
            </p>
          </div>

          <div className="flex items-center gap-4 bg-apple-darkPremium border border-white/5 p-4 rounded-2xl">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 text-amber-400 rounded-xl font-bold text-sm">
              <Flame className="w-5 h-5 fill-amber-500/20" />
              <span>{profile?.streak} Jours de Streak</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-apple-blue/10 text-apple-blue rounded-xl font-bold text-sm">
              <Trophy className="w-5 h-5" />
              <span>{profile?.xp} XP</span>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="flex flex-col justify-between h-48">
            <div className="flex justify-between items-start">
              <span className="text-xs text-apple-gray uppercase font-semibold tracking-wider">Niveau Actuel</span>
              <div className="p-2 bg-apple-blue/10 rounded-xl text-apple-blue">
                <Zap className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold tracking-tight mb-2">Niveau 3</div>
              <p className="text-xs text-apple-gray mb-4">Encore 250 XP pour le niveau 4</p>
              <ProgressBar progress={75} showLabel={false} />
            </div>
          </Card>

          <Card className="flex flex-col justify-between h-48">
            <div className="flex justify-between items-start">
              <span className="text-xs text-apple-gray uppercase font-semibold tracking-wider">Badges Débloqués</span>
              <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile?.badges.map((badge, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-apple-light"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <p className="text-xs text-apple-gray">Félicitations, vous êtes dans le top 15% !</p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between h-48">
            <div className="flex justify-between items-start">
              <span className="text-xs text-apple-gray uppercase font-semibold tracking-wider">Objectif Quotidien</span>
              <div className="p-2 bg-purple-500/10 rounded-xl text-purple-400">
                <Star className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">Leçon du jour complétée</div>
              <p className="text-xs text-apple-gray mb-4">Maintenez votre flamme active !</p>
              <ProgressBar progress={100} showLabel={false} />
            </div>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-apple-blue" /> Vos formations suivies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="flex flex-col md:flex-row gap-6 p-4">
              <img 
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=300&q=80" 
                alt="Formation Développeur Web Junior" 
                className="w-full md:w-32 h-32 object-cover rounded-xl"
              />
              <div className="flex-grow flex flex-col justify-between py-1">
                <div>
                  <span className="text-[10px] bg-apple-blue/15 text-apple-blue font-bold px-2 py-0.5 rounded uppercase">
                    Frontend
                  </span>
                  <h3 className="font-bold text-lg text-white mt-2">Formation Développeur Web Junior</h3>
                  <p className="text-xs text-apple-gray font-light mt-1">Apprenez HTML5, CSS3, JS, React et Node.js.</p>
                </div>
                <div className="mt-4">
                  <ProgressBar progress={65} />
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
};
export default Dashboard;
