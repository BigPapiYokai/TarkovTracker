import { hideoutItems } from "../data/items";
import { kappaQuests } from "../data/quests";
import ProgressBar from "../components/ProgressBar";

export default function Dashboard() {
  const hideoutCompleted = hideoutItems.filter(i => i.collected >= i.needed).length;
  const hideoutProgress = Math.floor((hideoutCompleted / hideoutItems.length) * 100);

  const questsCompleted = kappaQuests.filter(q => q.completed).length;
  const questProgress = Math.floor((questsCompleted / kappaQuests.length) * 100);

  return (
    <div className="home-bg min-h-screen text-white flex flex-col items-center justify-center">
      <img src="/images/logo.png" alt="Tarkov Logo" className="w-48 mb-6"/>
      <div className="w-3/4 max-w-xl space-y-4">
        <h2 className="text-xl font-bold">Hideout Progress</h2>
        <ProgressBar progress={hideoutProgress} />
        <h2 className="text-xl font-bold">Kappa Quest Progress</h2>
        <ProgressBar progress={questProgress} />
      </div>
    </div>
  );
}
