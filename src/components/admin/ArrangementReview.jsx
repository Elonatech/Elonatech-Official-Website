import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BASEURL } from "../../BaseURL/BaseURL";

const ArrangementReview = ({ application, onSaved }) => {
  const [arrangement, setArrangement] = useState(application.approvedArrangement || "");
  const [saving, setSaving] = useState(false);
  const save = async () => {
    if (!arrangement) return;
    setSaving(true);
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const res = await axios.patch(BASEURL + "/api/v1/etmpdp/" + application._id + "/arrangement",
        { approvedArrangement: arrangement }, { headers: { "x-access-token": token } });
      onSaved(res.data.data);
      toast.success("Participation arrangement saved.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save arrangement.");
    } finally { setSaving(false); }
  };
  const field = (label, value) => (
    <div className="mb-3">
      <label className="sad-label">{label}</label>
      <div className="sad-readonly" style={{ fontSize: 13, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{value || "—"}</div>
    </div>
  );
  return (
    <div className="mb-3">
      <label className="sad-label">Participation review</label>
      {field("On-site availability", application.attendanceAvailability === "Available" ? "Can attend on-site" :
        application.attendanceAvailability === "Constraints" ? "Attendance constraints" : "Not recorded")}
      {application.attendanceAvailability === "Constraints" && (
        <>
          {field("Attendance constraints", application.attendanceConstraints)}
          {field("In-person days", application.attendanceDays)}
          {field("Based in", application.attendanceLocation)}
        </>
      )}
      <label className="sad-label" htmlFor="approved-arrangement">Approved arrangement</label>
      <select id="approved-arrangement" className="form-select" value={arrangement}
        onChange={(e) => setArrangement(e.target.value)}>
        <option value="">Pending review</option>
        <option>On-site</option><option>Hybrid</option><option>Remote</option>
      </select>
      <button type="button" className="sad-btn-create mt-2" disabled={saving || !arrangement}
        onClick={save}>{saving ? "Saving..." : "Save arrangement"}</button>
    </div>
  );
};
export default ArrangementReview;
