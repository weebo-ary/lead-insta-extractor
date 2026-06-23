import Card from "@/components/ui/Card";

export default function StatsCard({ title, value }) {
  return (
    <Card>
      <p className="text-sm text-gray-500">{title}</p>

      <h3 className="mt-2 text-3xl font-bold">
        {value}
      </h3>
    </Card>
  );
}