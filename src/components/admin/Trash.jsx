import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
import { BASEURL } from "../../BaseURL/BaseURL";
import AdminSidebar from "./AdminSidebar";
import ConfirmModal from "./ConfirmModal";
import "./SuperAdminDashboard.css";

const TYPES = [
  { key: "jobs", label: "Jobs" },
  { key: "applications", label: "Job Applications" },
  { key: "blogs", label: "Blog Posts" },
];
const headers = () => ({ "x-access-token": JSON.parse(localStorage.getItem("token")) });
const label = (item) => item.title || item.fullName ||
  [item.firstname, item.lastname].filter(Boolean).join(" ") || item.email || item._id;

const Trash = () => {
  const [type, setType] = useState("jobs");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(BASEURL + "/api/v1/trash/" + type, { headers: headers(), params: { page } });
      setData(res.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load trash.");
      setData({ items: [], totalPages: 1 });
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, [type, page]);

  const act = async (item, permanent) => {

    setBusy(true);
    try {
      const url = BASEURL + "/api/v1/trash/" + type + "/" + item._id;
      if (permanent) await axios.delete(url, { headers: headers() });
      else await axios.post(url + "/restore", {}, { headers: headers() });
      toast.success(permanent ? "Permanently deleted." : "Restored.");
      if (data.items.length === 1 && page > 1) setPage(page - 1);
      else await load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not complete the operation.");
    } finally { setBusy(false); setPending(null); }
  };

  return (
    <>
      <Helmet><title>Trash — Elonatech</title></Helmet>
      <div className="sad-wrapper">
        <AdminSidebar active="trash" />
        <main className="sad-main">
          <div className="sad-header"><div>
            <h4 className="sad-title">Trash</h4>
            <p className="sad-subtitle">Restore deleted records within 7 days. Expired records are removed automatically.</p>
          </div></div>
          <div className="d-flex gap-2 flex-wrap mb-3">
            {TYPES.map((t) => <button key={t.key} type="button"
              className={"btn " + (type === t.key ? "btn-primary" : "btn-outline-secondary")}
              onClick={() => { setType(t.key); setPage(1); }}>{t.label}</button>)}
          </div>
          <div className="sad-table-card">
            {loading ? <div className="sad-loading">Loading trash...</div> :
              !data.items.length ? <div className="sad-loading">Trash is empty.</div> :
              <div className="table-responsive"><table className="sad-table">
                <thead><tr><th>RECORD</th><th>DELETED DATE</th><th>ACTIONS</th></tr></thead>
                <tbody>{data.items.map((item) => <tr key={item._id}>
                  <td data-label="Record">{label(item)}</td>
                  <td data-label="Deleted date">{new Date(item.deletedAt).toLocaleString()}</td>
                  <td data-label="Actions"><div className="job-actions-cell">
                    <button className="job-action-toggle" disabled={busy} onClick={() => setPending({ item, permanent: false })}>Restore</button>
                    <button className="job-action-delete" disabled={busy} onClick={() => setPending({ item, permanent: true })}>Permanently Delete</button>
                  </div></td>
                </tr>)}</tbody>
              </table></div>}
          </div>
          {data.totalPages > 1 && <div className="d-flex gap-2 mt-3">
            <button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page} of {data.totalPages}</span>
            <button className="btn btn-outline-secondary" disabled={page >= data.totalPages} onClick={() => setPage(page + 1)}>Next</button>
          </div>}
        </main>
      </div>
      {pending && <ConfirmModal title={pending.permanent ? "Permanently Delete" : "Restore Record"}
        confirmLabel={pending.permanent ? "Permanently Delete" : "Restore"} danger={pending.permanent}
        busy={busy} onCancel={() => setPending(null)} onConfirm={() => act(pending.item, pending.permanent)}>
        {pending.permanent ? "Permanently delete " + label(pending.item) + "? This cannot be undone."
          : "Restore " + label(pending.item) + "?" + (type === "applications" ? "" : " It will return as a draft.")}
      </ConfirmModal>}
    </>
  );
};
export default Trash;
