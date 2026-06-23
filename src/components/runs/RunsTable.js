import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Link from "next/link";
import { useRouter } from "next/navigation";

function getStatusTone(status) {
  switch (status) {
    case "completed":
      return "success";

    case "running":
      return "info";

    case "failed":
      return "danger";

    default:
      return "warning";
  }
}

export default function RunsTable({ runs = [] }) {
  const router = useRouter();
  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold">Recent Runs</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="py-3">Keyword</th>
              <th>Location</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Profiles</th>
              <th>Leads</th>
              <th>Created</th>
            </tr>
          </thead>

          <tbody>
            {runs.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-6 text-center text-gray-500">
                  No runs created yet.
                </td>
              </tr>
            ) : (
              runs.map((run) => (
                <tr
                  key={run.id}
                  onClick={() => router.push(`/runs/${run.id}`)}
                  className="cursor-pointer border-b hover:bg-gray-50"
                >
                  <td className="py-3 font-medium">
                    <Link
                      href={`/runs/${run.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {run.keyword}
                    </Link>
                  </td>
                  <td>{run.location}</td>
                  <td>
                    <Badge tone={getStatusTone(run.status)}>{run.status}</Badge>
                  </td>
                  <td>{run.progress || 0}%</td>
                  <td>
                    {run.profiles_scanned || 0}/{run.max_profiles || 50}
                  </td>
                  <td>{run.leads_found || 0}</td>
                  <td>
                    {run.created_at
                      ? new Date(run.created_at).toLocaleDateString()
                      : "-"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
