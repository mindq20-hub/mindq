
import React, { useState, useEffect } from 'react';
import { getQuestionsByLanguage, INITIAL_TIME, SESSION_QUIZ_SIZE } from './constants';
import { AppState, UserStats, Question, Language } from './types';
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import QuizPage from './pages/QuizPage';
import SuccessPage from './pages/SuccessPage';
import PaymentPage from './pages/PaymentPage';
import AdminPage from './pages/AdminPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import SciencePage from './pages/SciencePage';
import AdminLoginPage from './pages/AdminLoginPage';
import { Certificate } from './components/Certificate';

const App: React.FC = () => {
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [state, setState] = useState<AppState>({
    userName: '',
    userGender: '',
    userCountry: '',
    currentQuestionIndex: 0,
    responses: {},
    timeRemaining: {},
    status: window.location.pathname === '/cebola' ? 'admin-login' : 'landing',
    language: 'en'
  });

  const [ranking, setRanking] = useState<UserStats[]>([
    { id: '1', name: 'Alex M.', gender: 'masculino', country: 'Brasil', score: 28, iqEstimate: 142, completedAt: new Date(), paid: true },
    { id: '2', name: 'Sarah J.', gender: 'feminino', country: 'Portugal', score: 26, iqEstimate: 135, completedAt: new Date(), paid: true },
    { id: '3', name: 'Lucas K.', gender: 'masculino', country: 'Angola', score: 29, iqEstimate: 148, completedAt: new Date(), paid: true },
  ]);

  const [sales, setSales] = useState<{ id: string, amount: number, date: Date }[]>([]);

  // Update HTML attributes for language and direction
  useEffect(() => {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  }, [state.language]);

  const handleGoToOnboarding = () => {
    setState(prev => ({ ...prev, status: 'onboarding' }));
  };

  const handleLanguageChange = (lang: Language) => {
    setState(prev => ({ ...prev, language: lang }));
  };

  const handleStartQuiz = () => {
    const questionsPool = getQuestionsByLanguage(state.language);
    const logicPool = questionsPool.filter(q => q.category === 'logic').sort(() => 0.5 - Math.random()).slice(0, 10);
    const mathPool = questionsPool.filter(q => q.category === 'math').sort(() => 0.5 - Math.random()).slice(0, 10);
    const spatialPool = questionsPool.filter(q => q.category === 'spatial').sort(() => 0.5 - Math.random()).slice(0, 10);

    const selected = [...logicPool, ...mathPool, ...spatialPool].sort(() => 0.5 - Math.random());

    setSessionQuestions(selected);
    setState(prev => ({
      ...prev,
      status: 'quiz',
      currentQuestionIndex: 0,
      responses: {},
      timeRemaining: Object.fromEntries(selected.map(q => [q.id, INITIAL_TIME]))
    }));
  };

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setState(prev => ({
      ...prev,
      responses: { ...prev.responses, [questionId]: optionIndex }
    }));
  };

  const handleNext = () => {
    if (state.currentQuestionIndex < SESSION_QUIZ_SIZE - 1) {
      setState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
    } else {
      setState(prev => ({ ...prev, status: 'finished' }));
    }
  };

  const handlePrev = () => {
    if (state.currentQuestionIndex > 0) {
      setState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 }));
    }
  };

  const handleFinish = () => {
    setState(prev => ({ ...prev, status: 'payment' }));
  };

  const handlePaymentSuccess = (data?: { name: string, email: string }) => {
    let score = 0;
    sessionQuestions.forEach(q => {
      if (state.responses[q.id] === q.correctIndex) score++;
    });

    const iqEstimate = 70 + (score * 2.66);
    const finalName = data?.name || state.userName || (state.language === 'pt' ? "Explorador Anônimo" : "Anonymous Explorer");

    const newStat: UserStats = {
      id: Math.random().toString(36).substr(2, 9),
      name: finalName,
      gender: state.userGender as any || 'outro',
      country: state.userCountry || 'N/A',
      score,
      iqEstimate,
      completedAt: new Date(),
      paid: true
    };

    setRanking(prev => [...prev, newStat].sort((a, b) => b.score - a.score));
    setSales(prev => [...prev, { id: Date.now().toString(), amount: 0.97, date: new Date() }]);

    // Simulate DB save
    const db = JSON.parse(localStorage.getItem('mindq_db') || '[]');
    db.push({ ...newStat, email: data?.email });
    localStorage.setItem('mindq_db', JSON.stringify(db));

    setState(prev => ({ ...prev, status: 'certificate', userName: finalName }));
  };

  const goToAdmin = () => setState(prev => ({ ...prev, status: 'admin' }));
  const goToPrivacy = () => setState(prev => ({ ...prev, status: 'privacy' }));
  const goToTerms = () => setState(prev => ({ ...prev, status: 'terms' }));
  const goToScience = () => setState(prev => ({ ...prev, status: 'science' }));
  const backToHome = () => {
    window.history.pushState(null, '', '/');
    setState(prev => ({ ...prev, status: 'landing' }));
  };

  return (
    <div className={`min-h-screen gradient-bg ${state.language === 'ar' ? 'font-arabic' : ''}`}>
      {state.status === 'landing' && (
        <LandingPage
          lang={state.language}
          onLangChange={handleLanguageChange}
          onStart={handleGoToOnboarding}
          onAdmin={goToAdmin}
          onPrivacy={goToPrivacy}
          onTerms={goToTerms}
          onScience={goToScience}
          onHome={backToHome}
        />
      )}

      {state.status === 'onboarding' && (
        <OnboardingPage
          lang={state.language}
          name={state.userName}
          gender={state.userGender}
          country={state.userCountry}
          onNameChange={(name) => setState(prev => ({ ...prev, userName: name }))}
          onGenderChange={(gender) => setState(prev => ({ ...prev, userGender: gender }))}
          onCountryChange={(country) => setState(prev => ({ ...prev, userCountry: country }))}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {state.status === 'quiz' && (
        <QuizPage
          state={state}
          setState={setState}
          questions={sessionQuestions}
          onNext={handleNext}
          onPrev={handlePrev}
          onAnswer={handleAnswer}
        />
      )}

      {state.status === 'finished' && <SuccessPage lang={state.language} onContinue={handleFinish} />}
      {state.status === 'payment' && <PaymentPage lang={state.language} onSuccess={handlePaymentSuccess} />}

      {/* Certificate Page */}
      {state.status === 'certificate' && (
        <div className="min-h-screen bg-slate-50 py-12 px-4 flex flex-col items-center justify-center">
          <Certificate
            name={state.userName}
            gender={state.userGender}
            iqScore={Math.round(70 + ((Object.keys(state.responses).filter(k => state.responses[+k] === sessionQuestions.find(q => q.id === +k)?.correctIndex).length) * 2.66))}
            date={new Date().toLocaleDateString(state.language === 'pt' ? 'pt-BR' : 'en-US')}
          />
          <div className="mt-8 flex gap-4 no-print">
            <button onClick={() => window.print()} className="px-8 py-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition font-bold">
              {state.language === 'pt' ? 'Baixar Certificado (PDF)' : 'Download Certificate (PDF)'}
            </button>
            <button onClick={backToHome} className="px-8 py-3 bg-white text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition font-bold">
              {state.language === 'pt' ? 'Voltar ao Início' : 'Back to Home'}
            </button>
          </div>
        </div>
      )}

      {state.status === 'admin' && (
        <AdminPage
          ranking={ranking}
          sales={sales}
          onBack={backToHome}
        />
      )}

      {state.status === 'privacy' && (
        <PrivacyPage
          lang={state.language}
          onBack={backToHome}
          onLangChange={handleLanguageChange}
          onStart={handleGoToOnboarding}
          onAdmin={goToAdmin}
          onScience={goToScience}
          onPrivacy={goToPrivacy}
          onTerms={goToTerms}
        />
      )}

      {state.status === 'terms' && (
        <TermsPage
          lang={state.language}
          onBack={backToHome}
          onLangChange={handleLanguageChange}
          onStart={handleGoToOnboarding}
          onAdmin={goToAdmin}
          onScience={goToScience}
          onPrivacy={goToPrivacy}
          onTerms={goToTerms}
        />
      )}

      {state.status === 'science' && (
        <SciencePage
          lang={state.language}
          onBack={backToHome}
          onLangChange={handleLanguageChange}
          onStart={handleGoToOnboarding}
          onAdmin={goToAdmin}
          onScience={goToScience}
          onPrivacy={goToPrivacy}
          onTerms={goToTerms}
        />
      )}

      {state.status === 'admin-login' && (
        <AdminLoginPage
          onLogin={() => setState(prev => ({ ...prev, status: 'admin' }))}
          onBack={backToHome}
        />
      )}
    </div>
  );
};

export default App;
