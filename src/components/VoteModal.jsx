import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import { VoteContext } from "../context/VoteContext";

const VoteModal = ({ onClose }) => {
  const { monitors, addVote, getLeadingMonitor } = useContext(VoteContext);
  const [student, setStudent] = useState("");
  const [monitor, setMonitor] = useState(monitors[0]);
  const [msg, setMsg] = useState("");

  const handleSubmit = () => {
    if (!student) return;
    const success = addVote(student, monitor);
    if (!success) {
      setMsg("This student already voted!");
    } else {
      onClose();
    }
  };

  const suggestion = getLeadingMonitor();

  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px]">
        <h2 className="text-xl font-bold mb-4">Add New Vote</h2>

        {suggestion && (
          <p className="text-sm text-blue-600 mb-2">
            🤖 AI Suggestion: {suggestion} is currently leading!
          </p>
        )}

        <input
          type="text"
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
          className="border p-2 w-full mb-3"
        />

        <select
          value={monitor}
          onChange={(e) => setMonitor(e.target.value)}
          className="border p-2 w-full mb-3"
        >
          {monitors.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>

        {msg && <p className="text-red-500 text-sm">{msg}</p>}

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="px-4 py-2 border">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-500 text-white"
          >
            Vote
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default VoteModal;
