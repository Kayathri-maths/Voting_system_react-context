import { createContext, useState } from "react";

export const VoteContext = createContext();

const monitors = ["Kayathri", "kayu", "Rakesh"];

export const VoteProvider = ({ children }) => {
  const [votes, setVotes] = useState({
    Suresh: [],
    Deepank: [],
    Abhik: [],
  });

  const addVote = (student, monitor) => {
    const alreadyVoted = Object.values(votes).some((list) =>
      list.includes(student)
    );
    if (alreadyVoted) return false;

    setVotes((prev) => ({
      ...prev,
      [monitor]: [...prev[monitor], student],
    }));
    return true;
  };

  const deleteVote = (monitor, student) => {
    setVotes((prev) => ({
      ...prev,
      [monitor]: prev[monitor].filter((s) => s !== student),
    }));
  };

  const getLeadingMonitor = () => {
    let max = -1;
    let leader = null;

    for (let m of monitors) {
      if (votes[m].length > max) {
        max = votes[m].length;
        leader = m;
      }
    }
    return leader;
  };

  return (
    <VoteContext.Provider
      value={{ votes, monitors, addVote, deleteVote, getLeadingMonitor }}
    >
      {children}
    </VoteContext.Provider>
  );
};
