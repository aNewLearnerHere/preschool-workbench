import { cn } from "@/lib/utils";

interface PageHeaderProps {
  icon: string;
  title: string;
  subtitle: string;
  color?: "sun" | "peach" | "sky" | "grass" | "grape";
  right?: React.ReactNode;
}

const gradients = {
  sun: "from-sun to-sun-dark",
  peach: "from-peach to-peach-dark",
  sky: "from-sky to-sky-dark",
  grass: "from-grass to-grass-dark",
  grape: "from-grape to-grape-dark",
};

export default function PageHeader({
  icon,
  title,
  subtitle,
  color = "sun",
  right,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-blob bg-gradient-to-r px-8 py-6 shadow-pop-sm",
        gradients[color]
      )}
    >
      <div className="flex items-center gap-4">
        <span className="text-5xl animate-floaty drop-shadow-lg">{icon}</span>
        <div>
          <h1 className="font-cute text-3xl text-white drop-shadow-md">{title}</h1>
          <p className="text-sm text-white/85 font-medium">{subtitle}</p>
        </div>
      </div>
      {right}
    </div>
  );
}
