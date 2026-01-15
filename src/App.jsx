import { useContext, useState } from "react";
import { VoteContext } from "./context/VoteContext";
import VoteModal from "./components/VoteModal";

function App() {
  const { votes, deleteVote } = useContext(VoteContext);
  const [showModal, setShowModal] = useState(false);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b.length, 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center">Class Monitor Vote</h1>
      <p className="text-center mt-2">Total Votes: {totalVotes}</p>

      <div className="flex justify-center mt-4">
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add New Vote
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-10">
        {Object.keys(votes).map((monitor) => (
          <div key={monitor} className="border p-4 rounded">
            <h2 className="text-xl font-bold">{monitor}</h2>
            <p>Total: {votes[monitor].length}</p>

            {votes[monitor].map((student) => (
              <div key={student} className="flex justify-between mt-2">
                <span>{student}</span>
                <button
                  onClick={() => deleteVote(monitor, student)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {showModal && <VoteModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default App;
