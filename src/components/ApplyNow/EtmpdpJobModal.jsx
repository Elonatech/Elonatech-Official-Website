import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BASEURL } from "../../BaseURL/BaseURL";
import "../emptdp/applicationModal.css";

const SPECIALIZATIONS = [
  "Software Engineering",
  "Graphics, Motion Graphics & Brand Design",
  "Digital Marketing & Content Strategy",
  "IT Support, Networking & Infrastructure",
  "Computer Engineering",
  "Virtual Assistance & Digital Operations",
  "Data Analytics & Business Intelligence",
  "Cybersecurity & Information Security",
  "Not Sure Yet",
];
const QUALIFICATIONS = ["SSCE", "OND", "HND", "B.Sc", "M.Sc", "Other"];
const GRADUATE_STATUSES = [
  "Fresh Graduate", "Awaiting NYSC", "Serving NYSC member", "Seeking NYSC/PPA", "Exempted",
];
const initial = {
  fullName: "", email: "", phone: "", location: "", qualification: "",
  graduateStatus: "", specialization: "", statement: "",
};

const EtmpdpJobModal = ({ job, onClose }) => {
  const [values, setValues] = useState(initial);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i.test(values.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!file || file.type !== "application/pdf" || file.size > 15 * 1024 * 1024) {
      toast.error("Please upload a PDF CV of up to 15 MB.");
      return;
    }
    if (values.statement.trim().length < 50) {
      toast.error("Please write at least 50 characters for your statement.");
      return;
    }
    const data = new FormData();
    Object.entries(values).forEach(([key, value]) => data.append(key, value.trim()));
    data.append("jobId", job._id);
    data.append("file", file);
    setSubmitting(true);
    try {
      const res = await axios.post(BASEURL + "/api/v1/email/etmpdp-job", data, { timeout: 25000 });
      if (res.data.status === "success") {
        toast.success("Application submitted successfully.");
        onClose();
      } else {
        toast.error(res.data.message || "Could not submit application.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const textField = (name, label, type = "text") => (
    <div className="applymodal-field">
      <label className="applymodal-label" htmlFor={"etmpdp-job-" + name}>{label}</label>
      <input id={"etmpdp-job-" + name} name={name} type={type}
        className="applymodal-input" value={values[name]} onChange={update} required />
    </div>
  );
  const selectField = (name, label, options) => (
    <div className="applymodal-field">
      <label className="applymodal-label" htmlFor={"etmpdp-job-" + name}>{label}</label>
      <select id={"etmpdp-job-" + name} name={name} className="applymodal-input applymodal-select"
        value={values[name]} onChange={update} required>
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  );

  return (
    <>
      <div className="applymodal-backdrop" onClick={() => !submitting && onClose()} />
      <div className="applymodal-wrapper" role="dialog" aria-modal="true" aria-labelledby="etmpdp-job-title">
        <div className="applymodal-box">
          <div className="applymodal-header">
            <div>
              <h2 id="etmpdp-job-title" className="applymodal-title">Apply for {job.title}</h2>
              <p className="applymodal-subtitle">ETMPDP application</p>
            </div>
            <button type="button" className="applymodal-close" aria-label="Close application"
              onClick={onClose} disabled={submitting}>&times;</button>
          </div>
          <form className="applymodal-form" onSubmit={submit}>
            {textField("fullName", "Full Name")}
            <div className="applymodal-row">
              {textField("email", "Email Address", "email")}
              {textField("phone", "Phone Number", "tel")}
            </div>
            {textField("location", "Location")}
            <div className="applymodal-row">
              {selectField("qualification", "Highest Qualification", QUALIFICATIONS)}
              {selectField("specialization", "Specialization", SPECIALIZATIONS)}
            </div>
            {selectField("graduateStatus", "Graduate Status", GRADUATE_STATUSES)}
            <div className="applymodal-field">
              <label className="applymodal-label" htmlFor="etmpdp-job-file">Upload CV (PDF, max 15 MB)</label>
              <input id="etmpdp-job-file" type="file" accept="application/pdf" className="applymodal-input"
                onChange={(event) => setFile(event.target.files?.[0] || null)} required />
            </div>
            <div className="applymodal-field">
              <label className="applymodal-label" htmlFor="etmpdp-job-statement">Statement of Purpose</label>
              <textarea id="etmpdp-job-statement" name="statement" className="applymodal-input"
                value={values.statement} onChange={update} minLength={50} maxLength={1000} required />
            </div>
            <button type="submit" className="applymodal-submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};
export default EtmpdpJobModal;
