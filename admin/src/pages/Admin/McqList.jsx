import React, { useContext, useEffect } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const McqList = () => {
  const { backendUrl, aToken, mcq, getAllMcq } = useContext(AdminContext);

  useEffect(() => {
    getAllMcq();
  }, []);

  const deleteHandler = async (mcqId) => {
    if (!window.confirm("Are you sure you want to delete this MCQ?")) return;

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/mcq/delete-mcq`,
        { mcqId },
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        getAllMcq();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">MCQ List</h2>

      {mcq.length === 0 ? (
        <p>No MCQs found.</p>
      ) : (
        <div className="space-y-4">
          {mcq.map((item, idx) => (
            <div key={item._id} className="border rounded p-4 shadow-sm flex justify-between items-center">
              <div>
                <p className="font-semibold">{idx + 1}. {item.question}</p>
                <ul className="ml-4 list-disc">
                  {item.options.map((opt, index) => (
                    <li key={index}>{opt}</li>
                  ))}
                </ul>
                <p className="text-green-500 mt-1">Correct Answer: {item.correctAnswer}</p>
              </div>
              <button
                onClick={() => deleteHandler(item._id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default McqList;
