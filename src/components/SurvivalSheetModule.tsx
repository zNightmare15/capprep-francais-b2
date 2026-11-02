import React from 'react';
import {
  Volume2,
  LifeBuoy,
  Award,
  Mic2,
  HelpCircle,
} from 'lucide-react';
import { SURVIVAL_PHRASES } from '../data/interviewQuestions';
import { speechService } from '../utils/speech';

export const SurvivalSheetModule: React.FC = () => {
  const capgeminiValues = [
    {
      fr: "L'Honnêteté (Honesty)",
      es: 'Transparencia al comunicar avances o bloqueos en el sprint.',
      sentenceFr: "En équipe Agile, l'honnêteté et la transparence sont essentielles pour signaler rapidement un blocage.",
    },
    {
      fr: "L'Audace (Boldness)",
      es: 'Iniciativa para aprender tecnologías nuevas como PyTorch, React o Spring Boot.',
      sentenceFr: "J'aime faire preuve d'audace en explorant de nouvelles technologies comme le Deep Reinforcement Learning.",
    },
    {
      fr: 'La Confiance (Trust)',
      es: 'Cumplir compromisos y confiar en el equipo.',
      sentenceFr: 'La confiance mutuelle permet de travailler efficacement au sein d’un Agile Delivery Center.',
    },
    {
      fr: 'La Liberté (Freedom)',
      es: 'Autonomía y creatividad para proponer mejoras.',
      sentenceFr: "J'apprécie l'autonomie tout en respectant les standards de qualité du projet.",
    },
    {
      fr: "L'Esprit d'équipe / La Solidarité (Team Spirit)",
      es: 'Ayudar a los compañeros y compartir conocimiento.',
      sentenceFr: "Pour moi, l'esprit d'équipe est primordial pour réussir une livraison client.",
    },
    {
      fr: 'La Modestie (Modesty)',
      es: 'Reconocer que siempre estamos aprendiendo (aprendizaje continuo).',
      sentenceFr: "Avec modestie, je sais qu'il me reste beaucoup à apprendre en entreprise, et c'est ce qui me motive.",
    },
    {
      fr: 'Le Plaisir (Fun)',
      es: 'Disfrutar programando y resolviendo retos técnicos.',
      sentenceFr: 'Je prends énormément de plaisir à coder et à résoudre des problèmes techniques en équipe.',
    },
  ];

  const pronunciationRules = [
    {
      title: '1. La diferencia vital entre Presente y Pasado (-E vs -É)',
      detail:
        'En presente, "je développe" suena [zhe de-ve-lop] (la -e final NO suena). En pasado (Passé Composé), "j\'ai développé" suena [zhe de-ve-lo-pé] (la -é con acento SÍ suena como una E cerrada). ¡Esta única letra le dice al entrevistador si hablas en presente o en pasado!',
      audioSample: "Aujourd'hui je développe en Python, et l'année dernière j'ai développé en Java.",
    },
    {
      title: '2. La terminación verbal "-ENT" de 3ª persona plural SIEMPRE es MUDA',
      detail:
        'En "les serveurs fonctionnent" o "ils développent", la terminación "-ent" JAMÁS se pronuncia [ent]. Suena exactamente igual que el singular: [fonk-syon] y [de-ve-lop]. Pronunciar "-ent" en un verbo es el error #1 que baja de B2 a A2.',
      audioSample: 'Les ingénieurs travaillent en équipe et développent des solutions.',
    },
    {
      title: '3. Regla CaReFuL: ¿Qué consonantes finales se pronuncian en francés?',
      detail:
        'Por regla general, las consonantes al final de palabra son MUDAS (étudiant, temps, réseaux, appris -> no suenan la t, s, x finales), EXCEPTO las letras de la palabra CaReFuL (C, R, F, L): avec, serveur, actif, logiciel.',
      audioSample: 'Je suis étudiant et je travaille sur un serveur avec un logiciel.',
    },
    {
      title: '4. Sonidos clave: "OU"=[u], "U"=[ü], "AU/EAU"=[o], "OI"=[wa]',
      detail:
        '"Pour" suena [pur], "nouveau" suena [nu-vo], "concevoir / je conçois" suena [kon-se-vwar / zhe kon-swa], y "architecture" tiene la U francesa [ü].',
      audioSample: "J'ai choisi ce projet pour concevoir une nouvelle architecture.",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Section 1: Emergency Phrases for the Interview */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <LifeBuoy className="w-5 h-5 text-rose-400" />
          <h3 className="text-lg font-bold text-white">
            Frases Salvavidas B2 (« Jokers de Survie » para el Día de la Entrevista)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Tener estas 5 frases memorizadas te dará tranquilidad total: si el entrevistador habla rápido o te falta una palabra, sales del paso sonando como un profesional B2.
        </p>

        <div className="grid grid-cols-1 gap-4">
          {SURVIVAL_PHRASES.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 space-y-2.5 transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Situación #{idx + 1}: {item.situationEs}
                </span>
                <button
                  onClick={() => speechService.speak(item.phraseFr)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Escuchar en Francés
                </button>
              </div>
              <p className="text-base sm:text-lg font-bold text-white bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                « {item.phraseFr} »
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-300">🇪🇸 {item.phraseEs}</span>
                <span className="text-sky-300 font-mono">{item.phonetic}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Golden Pronunciation Rules */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Mic2 className="w-5 h-5 text-sky-400" />
          <h3 className="text-lg font-bold text-white">
            Las 4 Reglas de Oro de Pronunciación que Marcan el Nivel B2
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pronunciationRules.map((rule, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <h4 className="text-sm sm:text-base font-bold text-sky-300">
                  {rule.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {rule.detail}
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white italic">
                  « {rule.audioSample} »
                </span>
                <button
                  onClick={() => speechService.speak(rule.audioSample)}
                  className="p-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white shrink-0"
                  title="Escuchar ejemplo fonético"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Capgemini's 7 Official Values */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">
            Los 7 Valores Oficiales de Capgemini en Francés (Para Enamorar a RRHH)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capgeminiValues.map((val, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-emerald-400">
                    {val.fr}
                  </span>
                  <button
                    onClick={() => speechService.speak(val.sentenceFr)}
                    className="p-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-1">{val.es}</p>
              </div>
              <p className="text-xs text-slate-200 bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                « {val.sentenceFr} »
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Questions to ask the recruiter at the end */}
      <div className="bg-gradient-to-r from-sky-950/60 to-slate-900 border border-sky-500/30 rounded-2xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-sky-300 font-bold text-sm sm:text-base">
          <HelpCircle className="w-5 h-5" />
          Tus 3 Preguntas Ganadoras para el Final de la Entrevista (« Avez-vous des questions ? »)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              fr: "À quoi ressemble une journée type pour un stagiaire au sein de l'Agile Delivery Center de Valence ?",
              es: '¿Cómo es un día típico para un estudiante en prácticas en el ADC de Valencia?',
            },
            {
              fr: 'Quelles sont les technologies et méthodologies les plus utilisées sur vos projets francophones actuels ?',
              es: '¿Cuáles son las tecnologías y metodologías más usadas en vuestros proyectos francófonos actuales?',
            },
            {
              fr: 'Comment se déroule l’accompagnement et le suivi du stagiaire pendant les premières semaines ?',
              es: '¿Cómo se desarrolla el acompañamiento y seguimiento del estudiante durante las primeras semanas?',
            },
          ].map((q, i) => (
            <div
              key={i}
              className="bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between gap-2"
            >
              <p className="text-xs sm:text-sm font-semibold text-white">
                « {q.fr} »
              </p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <span className="text-[11px] text-slate-400">{q.es}</span>
                <button
                  onClick={() => speechService.speak(q.fr)}
                  className="p-1.5 rounded-lg bg-sky-600 text-white shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

