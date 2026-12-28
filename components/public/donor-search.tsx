"use client";
import { useState, type FormEvent } from "react";
import { Download, MapPin, Search } from "lucide-react";
import { BloodSelect, LocationSelect, Empty } from "../ui";
type Donor = {
  name: string;
  bloodGroup: string;
  district: string;
  upazila: string;
};
export function DonorSearch() {
  const [group, setGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [demo, setDemo] = useState(false);
  const [results, setResults] = useState<Donor[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/requests/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bloodGroup: group, district, upazila }),
      });
      if (!r.ok) throw Error();
      const data = await r.json();
      setResults(data.items);
      setDemo(data.demo);
    } catch {
      setError("Search is unavailable. Please try again.");
      setResults(null);
    } finally {
      setBusy(false);
    }
  }
  async function pdf() {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Lifeline donor search", 14, 20);
    doc.setFontSize(11);
    let y = 32;
    for (const d of results || []) {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
      doc.text(
        d.name + " | " + d.bloodGroup + " | " + d.upazila + ", " + d.district,
        14,
        y,
      );
      y += 9;
    }
    doc.save("lifeline-donors.pdf");
  }
  return (
    <main className="wrap page">
      <div className="eyebrow">
        <span className="eyebrow-line" /> DONOR DIRECTORY
      </div>
      <h1>Search donors</h1>
      <p className="lead">
        Select a blood group and location to find active donors.
      </p>
      <form className="surface form-grid" onSubmit={submit}>
        <label>
          Blood group
          <BloodSelect value={group} onChange={setGroup} />
        </label>
        <LocationSelect
          district={district}
          upazila={upazila}
          setDistrict={setDistrict}
          setUpazila={setUpazila}
        />
        <div className="full">
          <button className="btn primary" disabled={busy}>
            <Search size={17} /> {busy ? "Searching…" : "Search"}
          </button>
        </div>
      </form>
      {error && <p role="alert">{error}</p>}
      {results && demo && (
        <div className="notice">Showing fictional demo donors.</div>
      )}
      {results && (
        <section className="results">
          <div className="section-heading">
            <h2>Search results</h2>
            {results.length > 0 && (
              <button className="btn secondary" onClick={pdf}>
                <Download size={17} /> Download PDF
              </button>
            )}
          </div>
          {results.length === 0 ? (
            <Empty title="No matching donors">
              Try another location or blood group.
            </Empty>
          ) : (
            <div className="cards-grid">
              {results.map((d, i) => (
                <article className="request-card" key={i}>
                  <span className="blood-badge">{d.bloodGroup}</span>
                  <h3>{d.name}</h3>
                  <div className="meta">
                    <MapPin size={16} />
                    {d.upazila}, {d.district}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
