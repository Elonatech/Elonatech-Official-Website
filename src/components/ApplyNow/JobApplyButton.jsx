import { useState } from "react";
import ApplyNow from "./ApplyNow";
import EtmpdpJobModal from "./EtmpdpJobModal";

const JobApplyButton = ({ job }) => {
  const [open, setOpen] = useState(false);
  if (!["Etmpdp", "EtmpdpCore", "EtmpdpIgnite"].includes(job.applicationFormType)) return <ApplyNow job={job} />;
  return (
    <>
      <button className="btn border border-light text-light mb-3" style={{ backgroundColor: "#385994" }}
        onClick={() => setOpen(true)}><h6 className="mt-1">Apply Now</h6></button>
      {open && <EtmpdpJobModal job={job} onClose={() => setOpen(false)} />}
    </>
  );
};
export default JobApplyButton;
