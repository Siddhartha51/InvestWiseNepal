import React, { useContext, useState } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const AddMcq = () => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const { backendUrl, aToken} = useContext(AdminContext);

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!question || options.some(opt => !opt) || !correctAnswer) {
      return toast.error('Please fill in all fields');
    }

    try {
      const payload = { question, options, correctAnswer };

      const { data } = await axios.post(`${backendUrl}/api/admin/add-mcq`, payload, { headers: { aToken } });

      if (data.success) {
        toast.success(data.message);
        setQuestion('');
        setOptions(['', '', '', '']);
        setCorrectAnswer('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Add MCQ</p>

      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] flex flex-col gap-4">
        <div>
          <p>Question</p>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="border rounded px-3 py-2 w-full"
            placeholder="Enter your question"
            required
          />
        </div>

        <div>
          <p>Options</p>
          {options.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              value={opt}
              onChange={(e) => handleOptionChange(idx, e.target.value)}
              className="border rounded px-3 py-2 w-full mb-2"
              placeholder={`Option ${idx + 1}`}
              required
            />
          ))}
        </div>

        <div>
          <p>Correct Answer</p>
          <select
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            className="border rounded px-3 py-2 w-full"
            required
          >
            <option value="">Select correct answer</option>
            {options.map((opt, idx) => (
              <option key={idx} value={opt}>{opt || `Option ${idx + 1}`}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="bg-primary px-10 py-3 mt-4 text-white rounded-full">
          Add MCQ
        </button>
      </div>
    </form>
  );
};

export default AddMcq;