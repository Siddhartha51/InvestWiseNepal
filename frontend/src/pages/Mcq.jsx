import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Mcq = () => {
  const { mcq } = useContext(AppContext);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  const QUESTIONS_PER_PAGE = 4;
  const totalPages = Math.ceil(mcq.length / QUESTIONS_PER_PAGE);

  const handleOptionSelect = (mcqId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [mcqId]: option,
    }));
  };

  const handleSubmit = () => {
    let totalCorrect = 0;
    let totalAttempted = Object.keys(selectedAnswers).length;

    if (totalAttempted === 0) {
      toast.warning('Please answer at least one question!');
      return;
    }

    mcq.forEach((question) => {
      const userAnswer = selectedAnswers[question._id];
      if (userAnswer && userAnswer === question.correctAnswer) {
        totalCorrect++;
      }
    });

    setScore({ totalCorrect, totalAttempted });
    setIsSubmitted(true);

    toast.success(`You scored ${totalCorrect} out of ${totalAttempted}`);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setScore(null);
    setCurrentPage(0);
    toast.info('Quiz has been reset!');
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const paginatedMcq = mcq.slice(
    currentPage * QUESTIONS_PER_PAGE,
    (currentPage + 1) * QUESTIONS_PER_PAGE
  );

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg mt-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-primary">MCQs</h1>

      {mcq.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No MCQs available at the moment.</p>
      ) : (
        paginatedMcq.map((item, index) => {
          const userAnswer = selectedAnswers[item._id];
          const isCorrect = userAnswer === item.correctAnswer;

          return (
            <div
              key={item._id}
              className={`mb-8 p-6 border rounded-lg shadow-md transition-all duration-300 ${
                isSubmitted && userAnswer !== undefined
                  ? isCorrect
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'hover:shadow-lg'
              }`}
            >
              <h2 className="text-lg font-semibold mb-4">
                {(currentPage * QUESTIONS_PER_PAGE) + index + 1}. {item.question}
              </h2>

              <div className="flex flex-col gap-3">
                {item.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(item._id, option)}
                    className={`text-left px-4 py-3 rounded-lg border transition-all duration-300 focus:outline-none ${
                      userAnswer === option
                        ? 'bg-blue-100 border-blue-500 font-medium'
                        : 'hover:bg-gray-100'
                    } ${
                      isSubmitted &&
                      option === item.correctAnswer &&
                      userAnswer !== undefined
                        ? 'border-green-600 bg-green-200'
                        : ''
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {isSubmitted && userAnswer !== undefined && (
                <div
                  className={`mt-4 text-sm font-medium ${
                    isCorrect ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {isCorrect
                    ? 'Correct!'
                    : `Wrong! Correct Answer: ${item.correctAnswer}`}
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Pagination Buttons + Submit */}
      {!isSubmitted && mcq.length > 0 && (
        <div className="flex flex-col items-center gap-4 mt-6">
          <div className="flex justify-center gap-6">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className="border px-6 py-2 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              Previous
            </button>

            <button
              onClick={handleSubmit}
              className="bg-primary-gradient text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 shadow-md"
            >
              Submit
            </button>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages - 1}
              className="border px-6 py-2 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              Next
            </button>
          </div>

          {/* Page Number */}
          <div className="text-gray-600 font-medium mt-2">
            Page {currentPage + 1} of {totalPages}
          </div>
        </div>
      )}

      {/* Final Score */}
      {isSubmitted && score !== null && (
        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="text-2xl font-bold text-green-700">
            Final Score: {score.totalCorrect} / {score.totalAttempted}
          </div>

          <button
            onClick={handleReset}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            Retry Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Mcq;
