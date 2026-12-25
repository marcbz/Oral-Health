import { Icon, type IconName } from "@/components/ui/Icon";

const items: { label: string; icon: IconName }[] = [
  { label: "Private on this device", icon: "lock" },
  { label: "About 2 minutes", icon: "clock" },
  { label: "Not a diagnosis", icon: "shield" },
  { label: "Free reading", icon: "page" },
];

export function TrustStrip() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:justify-between">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2.5 text-[15px] font-medium text-ink md:text-base">
          <Icon name={item.icon} className="h-5 w-5 text-coral" />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
