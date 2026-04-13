import { PageHeader } from "@/components/PageHeader";

export default function AdminMembersPage() {
  return (
    <>
      <PageHeader title="Admin Members" description="Role, plan, status, renewal, and access control all live here." />
      <div className="card">
        <table className="table">
          <thead><tr><th>Email</th><th>Plan</th><th>Role</th><th>Status</th><th>Renewal</th></tr></thead>
          <tbody>
            <tr><td>user1@example.com</td><td>Premium</td><td>member</td><td>active</td><td>2026-04-30</td></tr>
            <tr><td>user2@example.com</td><td>Edge Pro</td><td>member</td><td>active</td><td>2026-05-12</td></tr>
            <tr><td>admin@example.com</td><td>Internal</td><td>admin</td><td>active</td><td>-</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
