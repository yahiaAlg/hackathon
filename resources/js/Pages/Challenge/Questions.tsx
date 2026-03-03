import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';

type Question = {
    content: string;
    choices: { text: string }[];
    correct_answer: number;
};

export default function Questions({ questions }: { questions: Question[] }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [correctAnswer, setCorrectAnswer] = useState<number | null>(null);
    const [timer, setTimer] = useState(45);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [quizStarted, setQuizStarted] = useState(false);

    // Timer logic
    useEffect(() => {
        if (!quizStarted || timer === 0 || answered) return;
        const timerInterval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timerInterval);
    }, [quizStarted, timer, answered]);

    const handleAnswer = (index: number) => {
        if (answered) return;
        setSelectedAnswer(index);
        setCorrectAnswer(questions[currentQuestionIndex].correct_answer);

        if (index === questions[currentQuestionIndex].correct_answer) {
            setScore((prev) => prev + 1);
        }
        setAnswered(true);
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
            setTimer(45);
            setAnswered(false);
            setSelectedAnswer(null);
            setCorrectAnswer(null);
        }
    };

    const handleFinish = () => {
        alert(`النتيجة: ${score} / ${questions.length}`);
    };

    const handleStartQuiz = () => {
        setQuizStarted(true);
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer(null);
        setCorrectAnswer(null);
        setScore(0);
        setAnswered(false);
        setTimer(45);
        setQuizStarted(false);
    };

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Challenge
                </h2>
            }
        >
            <Head title="Challenge" />

            <div className="py-12 text-right">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg p-6">
                        {!quizStarted ? (
                            <div dir="rtl" className="text-right">
                                <p className="text-lg font-medium text-gray-800">
                                    مرحبًا بك في التحدي! سوف تقوم بالإجابة على سلسلة من الأسئلة لاختبار معلوماتك. لكل سؤال حد زمني يبلغ 45 ثانية. حظًا موفقًا!
                                </p>
                                <button
                                    onClick={handleStartQuiz}
                                    className="mt-4 p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                                >
                                    ابدأ التحدي
                                </button>
                            </div>
                        ) : questions.length === 0 ? (
                            <p className="text-gray-950 p-4">لا توجد أسئلة مضافة!</p>
                        ) : (
                            <div>
                                <div className="mb-4">
                                    <p className="text-lg font-medium text-gray-800">{currentQuestion.content}</p>
                                    <div className="text-gray-600 mb-4">
                                        الوقت المتبقي: {timer} ثانية
                                    </div>
                                    <ul className="list-none space-y-2">
                                        {currentQuestion.choices.map((choice, i) => {
                                            const isSelected = selectedAnswer === i;
                                            const isCorrect = correctAnswer === i;
                                            return (
                                                <li
                                                    key={i}
                                                    className={`cursor-pointer p-3 rounded-lg border transition ${
                                                        isSelected
                                                            ? isCorrect
                                                                ? 'bg-gradient-to-r from-green-200 to-green-500 text-white'
                                                                : 'bg-gradient-to-r from-red-200 to-red-500 text-white'
                                                            : 'hover:bg-gray-100'
                                                    }`}
                                                    onClick={() => handleAnswer(i)}
                                                >
                                                    {choice.text}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                {answered ? (
                                    <div>
                                        {selectedAnswer !== correctAnswer && (
                                            <p className="text-gray-800">
                                                الإجابة الصحيحة: {currentQuestion.choices[correctAnswer!].text}
                                            </p>
                                        )}
                                        {currentQuestionIndex < questions.length - 1 ? (
                                            <button
                                                onClick={handleNextQuestion}
                                                className="mt-4 p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                                            >
                                                السؤال التالي
                                            </button>
                                        ) : (
                                            <div>
                                                <button
                                                    onClick={handleFinish}
                                                    className="mt-4 p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                                                >
                                                    إظهار النتيجة
                                                </button>
                                                <button
                                                    onClick={handleRestart}
                                                    className="mt-4 p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition ml-4"
                                                >
                                                    إعادة التحدي
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : null}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
