export default function ItemCard({ item, onToggle }) {
  return (
    <div className="border rounded-lg p-2 flex items-center hover:scale-105 transition-transform cursor-pointer bg-gray-800 text-white">
      <img src={item.image} alt={item.name} className="w-12 h-12 mr-2"/>
      <div className="flex-1">
        <h3 className="font-bold">{item.name}</h3>
        <p>{item.collected}/{item.needed}</p>
      </div>
      <input
        type="checkbox"
        checked={item.collected > 0}
        onChange={() => onToggle(item.id)}
        className="w-5 h-5"
      />
    </div>
  );
}
