import { ReactNode } from "react";

interface HealthCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function HealthCard({
  icon,
  title,
  description,
}: HealthCardProps) {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

      <div className="mb-5 inline-flex rounded-2xl bg-pink-100 p-3 text-[#E96A9A]">
        {icon}
      </div>

      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-500">
        {description}
      </p>

    </div>
  );
}