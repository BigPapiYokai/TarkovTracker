export default function QuestCard({ quest, onToggle }) {
  return (
    <div className="border rounded-lg p-2 flex justify-between items-center hover:bg-gray-700 transition-colors cursor-pointer bg-gray-800 text-white">
      <span>{quest.name} ({quest.trader})</span>
      <input
        type="checkbox"
        checked={quest.completed}
        onChange={() => onToggle(quest.id)}
        className="w-5 h-5"
      />
    </div>
  );
}
