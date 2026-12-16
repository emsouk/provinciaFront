'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock3, RotateCcw, Sparkles, X } from 'lucide-react';

type Course = {
  id: number;
  niveau: string;
  difficulte: string;
  langage: string;
  duree: number;
  question: string;
  reponses: { texte: string; valide: boolean }[];
};

const course: Course = {
  id: 1,
  niveau: 'Débutant',
  difficulte: 'Facile',
  langage: 'Corse',
  duree: 5,
  question: 'Comment dit-on « Bonjour » en corse ?',
  reponses: [
    { texte: 'Bonghjornu', valide: true },
    { texte: 'À prestu', valide: false },
    { texte: 'Grazie', valide: false },
  ],
};

export default function CoursePage() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isCorrect = selectedAnswer !== null && course.reponses[selectedAnswer].valide;

  function resetAnswer() {
    setSelectedAnswer(null);
    setIsSubmitted(false);
  }

  return (
    <main className="course-page">
      <header className="course-nav">
        <Link href="/" className="course-logo" aria-label="REGIO, retour à l’accueil">
          <Image src="/regio-logo.svg" alt="REGIO" width={52} height={52} priority />
        </Link>
        <Link href="/" className="course-back"><ArrowLeft size={17} /> Retour au site</Link>
      </header>

      <div className="course-shell">
        <div className="course-eyebrow"><span /> LEÇON INTERACTIVE · {course.langage.toUpperCase()}</div>
        <div className="course-heading">
          <div>
            <h1>Un mot après l’autre.</h1>
            <p>Découvre le {course.langage.toLowerCase()} en t’amusant.</p>
          </div>
          <div className="course-spark" aria-hidden="true">✳</div>
        </div>

        <div className="course-layout">
          <section className="course-quiz" aria-labelledby="course-question">
            <div className="course-quiz-top">
              <span className="course-question-label"><BookOpen size={17} /> QUESTION 01</span>
              <span className="course-question-id">COURS N°{course.id}</span>
            </div>

            <h2 id="course-question">{course.question}</h2>
            <p className="course-instruction">Choisis la bonne réponse :</p>

            <div className="course-answers" role="group" aria-label="Choisis une réponse">
              {course.reponses.map((response, index) => {
                const isSelected = selectedAnswer === index;
                const answerClass = isSubmitted && response.valide
                  ? ' course-answer--correct'
                  : isSubmitted && isSelected
                    ? ' course-answer--incorrect'
                    : isSelected
                      ? ' course-answer--selected'
                      : '';

                return (
                  <button
                    type="button"
                    key={`${course.id}-${response.texte}`}
                    className={`course-answer${answerClass}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedAnswer(index);
                      setIsSubmitted(false);
                    }}
                  >
                    <span className="course-answer-letter">{String.fromCharCode(65 + index)}</span>
                    <span>{response.texte}</span>
                    {isSubmitted && response.valide && <Check size={20} aria-label="Bonne réponse" />}
                    {isSubmitted && isSelected && !response.valide && <X size={20} aria-label="Mauvaise réponse" />}
                  </button>
                );
              })}
            </div>

            <div className="course-feedback" aria-live="polite">
              {isSubmitted && (
                isCorrect
                  ? <span className="course-feedback--correct"><Check size={18} /> Bravu ! C’est la bonne réponse.</span>
                  : <span className="course-feedback--incorrect"><X size={18} /> Pas tout à fait. Tu peux réessayer !</span>
              )}
            </div>

            <div className="course-quiz-actions">
              {isSubmitted && isCorrect ? (
                <button type="button" className="course-submit" onClick={resetAnswer}>
                  Rejouer <RotateCcw size={17} />
                </button>
              ) : isSubmitted ? (
                <button type="button" className="course-submit course-submit--quiet" onClick={resetAnswer}>
                  Choisir une autre réponse <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  className="course-submit"
                  disabled={selectedAnswer === null}
                  onClick={() => setIsSubmitted(true)}
                >
                  Vérifier ma réponse <ArrowRight size={17} />
                </button>
              )}
            </div>
          </section>

          <aside className="course-details" aria-label="Détails du cours">
            <div className="course-details-icon"><Sparkles size={23} /></div>
            <span className="course-details-kicker">TA PETITE LEÇON</span>
            <h2>À ton rythme,<br />avec le sourire.</h2>
            <p>Une question à la fois pour découvrir les mots et les expressions de chez nous.</p>

            <dl className="course-metadata">
              <div><dt><BookOpen size={16} /> Niveau</dt><dd>{course.niveau}</dd></div>
              <div><dt><Sparkles size={16} /> Difficulté</dt><dd>{course.difficulte}</dd></div>
              <div><dt><Clock3 size={16} /> Durée</dt><dd>{course.duree} min</dd></div>
            </dl>

            <div className="course-details-footer">✦ REGIO · LES LANGUES D’ICI</div>
          </aside>
        </div>
        <footer className="course-footer">Une petite leçon. Un grand sourire. <span>✦</span></footer>
      </div>
    </main>
  );
}
