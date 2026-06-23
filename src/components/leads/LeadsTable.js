import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

function getTemperatureTone(temperature) {
  if (temperature === "Hot") return "success";
  if (temperature === "Warm") return "warning";
  return "default";
}

export default function LeadsTable({ leads = [] }) {
  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold">Leads</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="py-3">Business</th>
              <th>Instagram</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Website</th>
              <th>Score</th>
              <th>Temperature</th>
            </tr>
          </thead>

          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-6 text-center text-gray-500">
                  No leads found yet.
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="border-b last:border-0">
                  <td className="py-3 font-medium">
                    {lead.business_name || "-"}
                  </td>

                  <td>
                    {lead.instagram_url ? (
                      <a
                        href={lead.instagram_url}
                        target="_blank"
                        className="text-blue-600 hover:underline"
                      >
                        @{lead.instagram_username || "profile"}
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td>{lead.phone || "-"}</td>
                  <td>{lead.email || "-"}</td>

                  <td>
                    {lead.website ? (
                      <a
                        href={lead.website}
                        target="_blank"
                        className="text-blue-600 hover:underline"
                      >
                        Website
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>

                  <td>{lead.lead_score || 0}</td>

                  <td>
                    <Badge tone={getTemperatureTone(lead.lead_temperature)}>
                      {lead.lead_temperature || "Cold"}
                    </Badge>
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