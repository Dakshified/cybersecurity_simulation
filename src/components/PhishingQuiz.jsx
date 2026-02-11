import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Shield, AlertTriangle, Check, X, Trophy, Play, RefreshCw, Award, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { QUIZ_SCENARIOS } from '../data/QuizData';
import './PhishingQuiz.css';

const PhishingQuiz = () => {
    const { t } = useLanguage();

    // Game State
    const [view, setView] = useState('landing'); // 'landing', 'game', 'feedback', 'results'
    const [scenarios, setScenarios] = useState([]);
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState([]); // Track user choices
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [userName, setUserName] = useState('');
    const [highScore, setHighScore] = useState(0);

    // Initialize
    useEffect(() => {
        const storedScore = localStorage.getItem('phish_quiz_highscore');
        if (storedScore) setHighScore(parseInt(storedScore));
    }, []);

    const startGame = () => {
        if (!userName.trim()) {
            alert("Please enter your name Agent!");
            return;
        }
        // Shuffle scenarios or pick random subset if needed
        setScenarios([...QUIZ_SCENARIOS]);
        setCurrentScenarioIndex(0);
        setScore(0);
        setAnswers([]);
        setStartTime(Date.now());
        setView('game');
    };

    const handleChoice = (isSafeChoice) => {
        const currentScenario = scenarios[currentScenarioIndex];
        // If scenario is safe and user chose safe -> Correct
        // If scenario is phishing and user chose phishing -> Correct
        const isCorrect = (currentScenario.type === 'Safe' && isSafeChoice) ||
            (currentScenario.type === 'Phishing' && !isSafeChoice);

        if (isCorrect) {
            setScore(prev => prev + 1);
            if (currentScenario.type === 'Phishing' && !isSafeChoice) {
                // Bonus for identifying phishing correctly? (optional)
            }
        }

        const answerRecord = {
            scenarioId: currentScenario.id,
            isCorrect,
            userChoice: isSafeChoice ? 'Safe' : 'Phishing',
            correctType: currentScenario.type
        };

        setAnswers([...answers, answerRecord]);
        setView('feedback');
    };

    const nextScenario = () => {
        if (currentScenarioIndex + 1 < scenarios.length) {
            setCurrentScenarioIndex(prev => prev + 1);
            setView('game');
        } else {
            finishGame();
        }
    };

    const finishGame = () => {
        setEndTime(Date.now());
        const finalScore = score; // Current score is already count of correct answers

        // Update High Score
        if (finalScore > highScore) {
            setHighScore(finalScore);
            localStorage.setItem('phish_quiz_highscore', finalScore);
        }

        setView('results');

        // Celebrate if perfect score
        if (finalScore === scenarios.length) {
            triggerConfetti();
        }
    };

    const triggerConfetti = () => {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        var randomInRange = function (min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function () {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    const formatTime = (ms) => {
        const seconds = Math.floor(ms / 1000);
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}s`;
    };

    // --- VIEWS ---

    const LandingView = () => (
        <div className="quiz-container landing-view">
            <div className="quiz-hero">
                <Shield size={64} className="hero-icon" />
                <h1>PhishCraft</h1>
                <p>Master the art of spotting cyber threats.</p>
            </div>

            <div className="player-input">
                <input
                    type="text"
                    placeholder="Enter Agent Name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="name-input"
                />
                <button className="start-btn" onClick={startGame}>
                    <Play size={20} /> START TRAINING
                </button>
            </div>

            {highScore > 0 && (
                <div className="highscore-pill">
                    <Trophy size={16} color="#FFD700" /> High Score: {highScore} / {QUIZ_SCENARIOS.length}
                </div>
            )}
        </div>
    );

    const GameView = () => {
        const scenario = scenarios[currentScenarioIndex];
        const progressPercent = ((currentScenarioIndex) / scenarios.length) * 100;

        return (
            <div className="quiz-container game-view">
                <div className="quiz-header">
                    <div className="progress-bar-container">
                        <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                    </div>
                    <div className="level-badge">
                        <span>Scenario {currentScenarioIndex + 1}/{scenarios.length}</span>
                        <span className={`diff-tag ${scenario.difficulty.toLowerCase()}`}>{scenario.difficulty}</span>
                    </div>
                </div>

                <div className="email-simulator">
                    <div className="email-meta">
                        <div className="meta-row"><strong>From:</strong> {scenario.sender}</div>
                        <div className="meta-row"><strong>Subject:</strong> {scenario.subject}</div>
                    </div>
                    <div className="email-content" dangerouslySetInnerHTML={{ __html: scenario.body }}></div>
                </div>

                <div className="decision-area">
                    <button className="decision-btn safe" onClick={() => handleChoice(true)}>
                        <Check size={24} /> This is SAFE
                    </button>
                    <button className="decision-btn phishing" onClick={() => handleChoice(false)}>
                        <AlertTriangle size={24} /> This is PHISHING
                    </button>
                </div>

                <div className="tips-hint">
                    <small>💡 Tip: Hover over links in the email to check their URL (simulated).</small>
                </div>
            </div>
        );
    };

    const FeedbackView = () => {
        const scenario = scenarios[currentScenarioIndex];
        const lastAnswer = answers[answers.length - 1];
        const isCorrect = lastAnswer.isCorrect;

        return (
            <div className="quiz-container feedback-view">
                <div className={`feedback-animate ${isCorrect ? 'correct' : 'wrong'}`}>
                    {isCorrect ? <Check size={80} /> : <X size={80} />}
                    <h2>{isCorrect ? 'Correct Analysis!' : 'Oops! Missed it.'}</h2>
                </div>

                <div className="explanation-card">
                    <h3>Analysis Report ({scenario.type})</h3>
                    <p>{scenario.explanation}</p>

                    {scenario.redFlags.length > 0 && (
                        <div className="red-flags-list">
                            <h4>🚨 Red Flags Found:</h4>
                            <ul>
                                {scenario.redFlags.map((flag, i) => (
                                    <li key={i}>{flag}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <button className="next-btn" onClick={nextScenario}>
                    Next Scenario <Play size={16} />
                </button>
            </div>
        );
    };

    const ResultsView = () => {
        const timeTaken = endTime - startTime;
        const percentage = Math.round((score / scenarios.length) * 100);

        return (
            <div className="quiz-container results-view">
                <div className="results-header">
                    <Award size={64} className="award-icon" />
                    <h1>Training Complete</h1>
                    <div className="score-display">
                        <span className="big-score">{percentage}%</span>
                        <span className="score-detail">({score}/{scenarios.length} Correct)</span>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-pill">
                        <Clock size={16} /> Time: {formatTime(timeTaken)}
                    </div>
                    <div className="stat-pill">
                        <Trophy size={16} /> Rank: {percentage >= 90 ? 'Cyber Ninja' : percentage >= 70 ? 'Security Analyst' : 'Trainee'}
                    </div>
                </div>

                <div className="action-buttons">
                    <button className="restart-btn" onClick={startGame}>
                        <RefreshCw size={18} /> Try Again
                    </button>
                    {/* Add share button if needed */}
                </div>
            </div>
        );
    };

    return (
        <div id="phishing-game-container">
            {view === 'landing' && <LandingView />}
            {view === 'game' && <GameView />}
            {view === 'feedback' && <FeedbackView />}
            {view === 'results' && <ResultsView />}
        </div>
    );
};

export default PhishingQuiz;
