import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Globe, Shield, Terminal, Zap, Layers, Server, Compass } from 'lucide-react';
import Button from '../components/Button';
import Navbar from '../components/Navbar';
import Card from '../components/Card';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const technologies = [
    { name: 'HTML5', icon: Globe, desc: 'Squelette web sémantique' },
    { name: 'CSS3', icon: Layers, desc: 'Design moderne & responsive' },
    { name: 'JavaScript', icon: Code2, desc: 'Dynamisme & logique frontend' },
    { name: 'React', icon: Zap, desc: 'Composants interactifs' },
    { name: 'Node.js', icon: Server, desc: 'Serveurs robustes et scalables' },
    { name: 'MongoDB', icon: Terminal, desc: 'Base de données NoSQL flexible' },
    { name: 'Git & GitHub', icon: Shield, desc: 'Contrôle de version moderne' }
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden selection:bg-apple-blue selection:text-white">
      <Navbar />

      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 max-w-7xl mx-auto px-6 text-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full bg-apple-blue/10 blur-[80px] md:blur-[140px] pointer-events-none" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.span
            variants={itemVariants}
            className="px-4 py-1.5 rounded-full glass-panel text-xs text-apple-blue font-bold tracking-widest uppercase mb-6"
          >
            My.Perfect|Academia
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-black tracking-tight leading-none text-white max-w-4xl"
          >
            Devenez un <br className="hidden md:block"/>
            <span className="bg-gradient-to-r from-white via-apple-light to-apple-blue bg-clip-text text-transparent">
              dev parfait.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-lg md:text-xl text-apple-gray max-w-2xl font-light leading-relaxed font-content"
          >
            La plateforme d’apprentissage moderne, premium et pensée pour l’Afrique. Apprenez le développement web à l’aide d'un parcours structuré sans fioritures.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/sign-up')}
              className="group gap-2 w-full sm:w-auto"
            >
              <span>Commencer gratuitement</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => navigate('/courses')}
              className="w-full sm:w-auto"
            >
              Découvrir les formations
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative py-24 border-t border-white/5 bg-gradient-to-b from-black to-apple-darkPremium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Les technologies maîtrisées
            </h2>
            <p className="text-apple-gray font-light">
              Un programme axé à 100% sur les technologies les plus recherchées par les recruteurs internationaux et locaux.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {technologies.map((tech, i) => {
              const TechIcon = tech.icon;
              return (
                <Card key={i} className="flex flex-col items-start gap-4">
                  <div className="p-3 bg-apple-blue/10 rounded-xl">
                    <TechIcon className="w-6 h-6 text-apple-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{tech.name}</h3>
                    <p className="text-sm text-apple-gray mt-1">{tech.desc}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Des Roadmaps Claires & Linéaires
            </h2>
            <p className="text-apple-gray font-light">
              Pas de dispersion. Nous avons tracé les routes parfaites pour vous amener au niveau professionnel.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-apple-blue" />
                <h3 className="text-xl font-bold text-white">Parcours Frontend</h3>
              </div>
              <p className="text-apple-gray text-sm font-light">
                Spécialisez-vous dans la conception d’interfaces web ultra-rapides, interactives et adaptées aux mobiles.
              </p>
              
              <div className="flex flex-col gap-3 mt-4">
                {[
                  { step: "HTML5", desc: "Structure sémantique et accessibilité" },
                  { step: "CSS3 & Tailwind", desc: "Mise en page, responsive et animations" },
                  { step: "JavaScript Modern", desc: "Manipulations du DOM, requêtes asynchrones" },
                  { step: "React.js & TS", desc: "Composants, hooks, gestion globale d’état" },
                  { step: "Consommation d'API", desc: "Intégration d'API REST et GraphQL" },
                  { step: "Déploiement", desc: "Hébergement cloud optimisé (Vercel/Netlify)" }
                ].map((item, idx, arr) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-apple-blue/15 text-apple-blue font-bold text-sm flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      {idx !== arr.length - 1 && (
                        <div className="w-[2px] h-10 bg-white/10 my-1" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{item.step}</h4>
                      <p className="text-xs text-apple-gray">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <Server className="w-6 h-6 text-apple-blue" />
                <h3 className="text-xl font-bold text-white">Parcours Backend</h3>
              </div>
              <p className="text-apple-gray text-sm font-light">
                Maîtrisez les architectures de données, la sécurité et la logique métier côté serveur.
              </p>
              
              <div className="flex flex-col gap-3 mt-4">
                {[
                  { step: "Node.js & Express", desc: "Création de serveurs HTTP et gestion du routage" },
                  { step: "TypeScript", desc: "Typage statique pour des applications fiables" },
                  { step: "Bases de Données (MongoDB)", desc: "Modélisation NoSQL évolutive et requêtage" },
                  { step: "Authentification", desc: "Gestion sécurisée des sessions et jetons JWT" },
                  { step: "Développement d'API REST", desc: "CRUD, sécurité, filtres et pagination" },
                  { step: "Docker", desc: "Conteneurisation et environnements isolés" }
                ].map((item, idx, arr) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-apple-blue/15 text-apple-blue font-bold text-sm flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      {idx !== arr.length - 1 && (
                        <div className="w-[2px] h-10 bg-white/10 my-1" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{item.step}</h4>
                      <p className="text-xs text-apple-gray">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-12 text-center text-apple-gray text-xs font-light">
        <p>My.Perfect|Academia © 2026. Conçu pour "Devenir un dev parfait."</p>
      </footer>
    </div>
  );
};
export default LandingPage;
