import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const LearnStocks = () => {
    const navigate = useNavigate();
    const [modules, setModules] = useState([]);
    const [selectedModule, setSelectedModule] = useState(null);
    const [quiz, setQuiz] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [question, setQuestion] = useState('');
    const [aiAnswer, setAiAnswer] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('modules');

    useEffect(() => {
        fetchModules();
    }, []);

    const fetchModules = async () => {
        try {
            const response = await api.get('/guidance/education/modules');
            setModules(response.data.modules);
        } catch (err) {
            console.error(err);
        }
    };

    const startQuiz = async (moduleId) => {
        setLoading(true);
        try {
            const response = await api.get(`/guidance/education/quiz/${moduleId}`);
            setQuiz(response.data);
            setCurrentQuestion(0);
            setAnswers([]);
            setShowResults(false);
            setActiveTab('quiz');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (answerIndex) => {
        const newAnswers = [...answers, answerIndex];
        setAnswers(newAnswers);

        if (currentQuestion < quiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowResults(true);
        }
    };

    const calculateScore = () => {
        let correct = 0;
        quiz.questions.forEach((q, i) => {
            if (answers[i] === q.correctAnswer) correct++;
        });
        return Math.round((correct / quiz.questions.length) * 100);
    };

    const askGemini = async () => {
        if (!question.trim()) return;
        setLoading(true);
        try {
            const response = await api.post('/guidance/education/ask', { question });
            setAiAnswer(response.data);
            setActiveTab('ai');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">← Back</button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🎓 Learn Stocks</h1>
                    <p className="text-gray-400">Interactive courses, quizzes & AI-powered Q&A</p>
                </div>

                {/* Tab Navigation */}
                <div className="card-glass mb-6">
                    <div className="flex gap-2">
                        <button onClick={() => setActiveTab('modules')}
                            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === 'modules' ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
                            📚 Courses
                        </button>
                        <button onClick={() => setActiveTab('quiz')}
                            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === 'quiz' ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
                            ✅ Quiz
                        </button>
                        <button onClick={() => setActiveTab('ai')}
                            className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${activeTab === 'ai' ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
                            🤖 Ask AI
                        </button>
                    </div>
                </div>

                {/* Modules Tab */}
                {activeTab === 'modules' && (
                    <div className="space-y-4">
                        {modules.map((module, i) => (
                            <div key={module.id} className="card-glass hover-lift">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-3xl">{i + 1}</span>
                                            <h3 className="text-2xl font-bold text-white">{module.title}</h3>
                                        </div>
                                        <p className="text-gray-400 mb-3">{module.description}</p>
                                        <div className="flex gap-3 text-sm">
                                            <span className="px-3 py-1 bg-blue-500/30 rounded-full text-blue-300">⏱️ {module.duration}</span>
                                            <span className="px-3 py-1 bg-purple-500/30 rounded-full text-purple-300">📊 {module.level}</span>
                                        </div>
                                    </div>
                                    {module.hasQuiz && (
                                        <button onClick={() => startQuiz(module.id)}
                                            className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all">
                                            Take Quiz
                                        </button>
                                    )}
                                </div>

                                <div className="bg-gray-800 p-4 rounded-xl mb-4">
                                    <p className="text-white font-semibold mb-2">Topics Covered:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {module.topics.map((topic, j) => (
                                            <span key={j} className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300">{topic}</span>
                                        ))}
                                    </div>
                                </div>

                                {module.examples && module.examples.length > 0 && (
                                    <div className="bg-green-900/20 p-4 rounded-xl">
                                        <p className="text-green-400 font-semibold mb-2">💡 {module.examples[0].title}</p>
                                        <p className="text-gray-300">{module.examples[0].content}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Quiz Tab */}
                {activeTab === 'quiz' && (
                    <div>
                        {!quiz && (
                            <div className="card-glass text-center py-16">
                                <div className="text-6xl mb-4">✅</div>
                                <h3 className="text-2xl font-bold text-white mb-2">Select a Course</h3>
                                <p className="text-gray-400">Go to Courses tab and click "Take Quiz"</p>
                            </div>
                        )}

                        {quiz && !showResults && (
                            <div className="card-glass">
                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-2xl font-bold text-white">{quiz.title}</h3>
                                        <span className="text-gray-400">Question {currentQuestion + 1} of {quiz.questions.length}</span>
                                    </div>
                                    <div className="bg-gray-700 rounded-full h-2">
                                        <div className="bg-white h-full rounded-full transition-all"
                                            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}></div>
                                    </div>
                                </div>

                                <div className="bg-gray-800 p-6 rounded-xl mb-6">
                                    <h4 className="text-xl font-bold text-white mb-6">{quiz.questions[currentQuestion].question}</h4>
                                    <div className="space-y-3">
                                        {quiz.questions[currentQuestion].options.map((option, i) => (
                                            <button key={i} onClick={() => handleAnswer(i)}
                                                className="w-full p-4 bg-gray-700 hover:bg-gray-600 rounded-xl text-left text-white font-semibold transition-all">
                                                {String.fromCharCode(65 + i)}. {option}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {showResults && (
                            <div className="card-glass">
                                <div className="text-center mb-8">
                                    <div className="text-6xl mb-4">{calculateScore() >= 60 ? '🎉' : '📚'}</div>
                                    <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                                    <div className="text-6xl font-bold text-white mb-2">{calculateScore()}%</div>
                                    <p className="text-gray-400">{calculateScore() >= 60 ? 'Great job! You passed!' : 'Keep learning and try again!'}</p>
                                </div>

                                <div className="space-y-4">
                                    {quiz.questions.map((q, i) => (
                                        <div key={i} className={`p-4 rounded-xl ${answers[i] === q.correctAnswer ? 'bg-green-900/30 border border-green-500' : 'bg-red-900/30 border border-red-500'}`}>
                                            <div className="flex items-start gap-3 mb-2">
                                                <span className="text-2xl">{answers[i] === q.correctAnswer ? '✅' : '❌'}</span>
                                                <div className="flex-1">
                                                    <p className="text-white font-semibold mb-2">{q.question}</p>
                                                    <p className="text-gray-300 text-sm mb-2">
                                                        Your answer: <span className={answers[i] === q.correctAnswer ? 'text-green-400' : 'text-red-400'}>
                                                            {q.options[answers[i]]}
                                                        </span>
                                                    </p>
                                                    {answers[i] !== q.correctAnswer && (
                                                        <p className="text-gray-300 text-sm mb-2">
                                                            Correct answer: <span className="text-green-400">{q.options[q.correctAnswer]}</span>
                                                        </p>
                                                    )}
                                                    <p className="text-gray-400 text-sm">{q.explanation}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button onClick={() => { setQuiz(null); setActiveTab('modules'); }}
                                    className="w-full mt-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all">
                                    Back to Courses
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* AI Q&A Tab */}
                {activeTab === 'ai' && (
                    <div className="space-y-6">
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">🤖 Ask Gemini AI</h3>
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && askGemini()}
                                    placeholder="Ask any stock market question..."
                                    className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white"
                                />
                                <button onClick={askGemini} disabled={loading}
                                    className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all disabled:opacity-50">
                                    {loading ? 'Thinking...' : 'Ask'}
                                </button>
                            </div>
                        </div>

                        {aiAnswer && (
                            <div className="space-y-4">
                                <div className="card-glass bg-blue-900/20">
                                    <h4 className="text-lg font-bold text-white mb-3">📝 Simple Answer</h4>
                                    <p className="text-gray-300">{aiAnswer.simpleAnswer}</p>
                                </div>

                                <div className="card-glass">
                                    <h4 className="text-lg font-bold text-white mb-3">📚 Detailed Explanation</h4>
                                    <p className="text-gray-300 leading-relaxed">{aiAnswer.detailedExplanation}</p>
                                </div>

                                <div className="card-glass bg-green-900/20">
                                    <h4 className="text-lg font-bold text-white mb-3">💡 Indian Market Example</h4>
                                    <p className="text-green-400 font-semibold mb-2">{aiAnswer.indianExample.company}</p>
                                    <p className="text-gray-300">{aiAnswer.indianExample.scenario}</p>
                                </div>

                                <div className="card-glass">
                                    <h4 className="text-lg font-bold text-white mb-3">🔗 Related Concepts</h4>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {aiAnswer.relatedConcepts.map((concept, i) => (
                                            <span key={i} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">{concept}</span>
                                        ))}
                                    </div>
                                    <p className="text-gray-400">{aiAnswer.nextSteps}</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LearnStocks;
