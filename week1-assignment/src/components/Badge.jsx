

export default function Badge({ label, value }) {
  return (
    <div style={{ margin: "8px 0" }}>
      <span style={{ fontWeight: "600", marginRight: "6px" }}>
        {label}
      </span>
      <span style={{ color: "#2563eb", fontWeight: "bold" }}>
        {value}
      </span>
    </div>
  );
}
