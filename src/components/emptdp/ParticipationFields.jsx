const ParticipationFields = ({ value, onChange }) => (
  <div className="applymodal-field">
    <p className="applymodal-participation-note">ETMPDP is primarily on-site. Practical sessions and assessments may require attendance at Elonatech or an approved location. Alternatives require approval and depend on your specialization.</p>
    <label className="applymodal-label" htmlFor="onsite-availability">Can you attend on-site?</label>
    <select id="onsite-availability" className="applymodal-input applymodal-select"
      value={value.availability} onChange={(e) => onChange({ ...value, availability: e.target.value })} required>
      <option value="">Select an answer</option>
      <option value="Available">Yes, I can attend on-site</option>
      <option value="Constraints">I may have attendance constraints</option>
    </select>
    {value.availability === "Constraints" && (
      <>
        <label className="applymodal-label" htmlFor="attendance-constraints">Describe your constraints</label>
        <textarea id="attendance-constraints" className="applymodal-input" required maxLength={1000}
          value={value.constraints} onChange={(e) => onChange({ ...value, constraints: e.target.value })} />
        <label className="applymodal-label" htmlFor="attendance-days">Days you can attend in person</label>
        <input id="attendance-days" className="applymodal-input" required maxLength={200}
          value={value.days} onChange={(e) => onChange({ ...value, days: e.target.value })} />
        <label className="applymodal-label" htmlFor="attendance-location">Where are you based?</label>
        <input id="attendance-location" className="applymodal-input" required maxLength={200}
          value={value.location} onChange={(e) => onChange({ ...value, location: e.target.value })} />
      </>
    )}
  </div>
);
export default ParticipationFields;
