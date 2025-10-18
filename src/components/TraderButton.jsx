export default function TraderButton({ trader, onClick }) {
  return (
    <button
      onClick={onClick}
      className="m-1 p-1 rounded-full hover:scale-110 transition-transform"
    >
      <img src={`/images/${trader.toLowerCase()}.png`} alt={trader} className="w-12 h-12"/>
    </button>
  );
}
