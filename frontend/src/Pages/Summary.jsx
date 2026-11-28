import React from 'react'
import { useNavigate } from 'react-router-dom'

const Summary = ({ submissions, handleDelete, handleNewForm, handleEdit }) => {

  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto">

      <h2 className="text-2xl font-bold mb-5">All submissions</h2>

      {submissions.length === 0 ? (
        <p className="text-gray-500">No submissions found</p>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {submissions.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-5 shadow bg-white"
            >

              <h3 className="text-lg font-bold mb-3">
                {item.name}
              </h3>

              {item.image && (
                <img src={URL.createObjectURL(item.image)}
                  alt="Profile"
                  className="w-24 h-24 object-cover rounded mb-3"
                />
              )}

              <div className="space-y-2 text-sm">

                <p>Email: {item.email}</p>

                <p>Age: {item.age}</p>

                <p>Mobile: {item.mobile}</p>

                <p>Date of Birth: {item.dob}</p>

                <p>Gender: {item.gender}</p>

                <p>Hobbies: {item.hobbies.join(",")}</p>

                <p>Portfolio: {item.portfolio}</p>

                <p>Experience: {item.experience}</p>

              </div>

              <div className='flex gap-3 mt-5'>

                <button
                  onClick={() => {
                    handleEdit(item);
                    navigate("/");
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}
        </div>
      )}
      <button
        onClick={() => {
          handleNewForm();
          navigate("/");
        }}
        className="bg-green-600 text-white px-4 py-2 rounded mb-5"
      >
        New Submission
      </button>
    </div>
  )
}

export default Summary;