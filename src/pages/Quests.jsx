import { useState, useEffect } from "react";
import { kappaQuests } from "../data/quests";
import QuestCard from "../components/QuestCard";
import TraderButton from "../components/TraderButton";

export default function Quests() {
  const [quests, setQuests] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("kappaQuests");
    setQuests(saved ? JSON.parse(saved) : kappaQuests);
  }, []);

  const toggleQuest = id => {
    const updated = quests.map(q => q.id === id ? {...q, completed: !q.completed} : q);
    setQuests(updated);
    localStorage.setItem("kappaQuests", JSON.stringify(updated));
  };

  const traders = [...new Set(kappaQuests.map(q => q.trader))];

  return (
    <div className="min-h-screen p-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Kappa Quests</h1>
      <div className="flex mb-4">
        <button onClick={() => setFilter("")} className="px-2 py-1 bg-gray-700 rounded mr-2">All</button>
        {traders.map(t => (
          <TraderButton key={t} trader={t} onClick={() => setFilter(t)} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quests.filter(q => !filter || q.trader === filter).map(q => (
          <QuestCard key={q.id} quest={q} onToggle={toggleQuest} />
        ))}
      </div>
    </div>
  );
}
