import GameCanvas from "@/components/GameCanvas";
import { useScores } from "@/hooks/use-scores";
import { Trophy, Loader2, Gamepad2 } from "lucide-react";

export default function Home() {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-black overflow-hidden flex items-center justify-center">
      <GameCanvas />
    </div>
  );
}

function InstructionCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors">
      <div className="text-2xl">{icon}</div>
      <div>
        <h3 className="text-white font-bold text-sm uppercase tracking-wide">{title}</h3>
        <p className="text-white/60 text-xs">{desc}</p>
      </div>
    </div>
  );
}
