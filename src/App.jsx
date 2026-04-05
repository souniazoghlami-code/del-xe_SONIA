import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "sonia-travel-deluxe-v2";

const tripTypes = {
  city: {
    label: "Städtetrip",
    capsule: [
      "Blazer oder Statement-Jacke",
      "2 vielseitige Tops",
      "1 Jeans oder City-Hose",
      "1 Kleid für Dinner / Brunch",
      "Leichte Schicht für abends",
    ],
    pack: [
      "Powerbank",
      "Crossbody-Tasche",
      "Ladekabel",
      "Sonnenbrille",
    ],
  },
  business: {
    label: "Business",
    capsule: [
      "1 Business-Blazer",
      "2 business-taugliche Oberteile",
      "1 Stoffhose oder smarter Rock / Hose",
      "1 Reserve-Outfit",
      "1 Abendoption für Essen / Meeting",
    ],
    pack: [
      "Laptop + Ladegerät",
      "Unterlagen / Buchungsdaten",
      "Notizbuch",
      "Kamm",
      "Mini-Steamer oder Anti-Knitter-Spray",
    ],
  },
  beach: {
    label: "Strand",
    capsule: [
      "2 luftige Kleider / Kaftane",
      "2 Badeoutfits",
      "1 leichtes Abendteil",
      "1 luftige Hose oder Shorts",
      "1 Überwurf",
    ],
    pack: [
      "Sonnencreme",
      "After-Sun",
      "Strandtasche",
      "Sonnenhut",
      "Wasserflasche",
    ],
  },
};

const oscarPack = [
  "Oskars Futter",
  "Napf",
  "Leine + Geschirr",
  "Kotbeutel",
  "Hundedecke",
  "Leckerli",
  "Impfpass / Unterlagen",
  "Medikamente / Pflege",
];

const budgetCategories = ["Hotel", "Essen", "Transport", "Shopping", "Aktivitäten", "Oscar", "Sonstiges"];
const bookingTypes = ["Flug", "Hotel", "Zug", "Restaurant", "Transfer", "Termin"];
const jewelryModes = {
  low: { label: "Low Profile", items: ["Minimaler Schmuck", "Nichts Auffälliges", "Sicher & clean"] },
  balanced: { label: "Balanced", items: ["Dezent + 1 Highlight", "Flexible Kombination", "Ein Tages- und ein Abendstück"] },
  statement: { label: "Statement", items: ["Layering-Optionen", "Mehrere sichtbare Stücke", "Statement-Schmuck für City"] },
};

const uid = () => Math.random().toString(36).slice(2, 10);

function formatMoney(value) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(Number(value || 0));
}

function buildCapsule(trip) {
  const baseType = tripTypes[trip.type] || tripTypes.city;
  const wardrobe = [...baseType.capsule];
  const extras = [...baseType.pack];

  if (trip.hybrid) {
    wardrobe.push("1 Hybrid-Look: City + Beach tauglich");
    wardrobe.push("1 Strandkleid oder Kaftan");
    extras.push("Slides / Strand-Schuhe");
    extras.push("Badeoutfit");
  }

  const shoes = [
    "Bequeme Alltagsschuhe",
    "Smartes Paar für Tagsüber / Dinner",
    "Abendschuhe / Statement-Schuhe",
  ];

  if (trip.type === "beach" || trip.hybrid) {
    shoes.push("Slides / Flip-Flops");
  }

  const skincare = [
    "Reinigung",
    "1 Serum",
    "Creme",
    "SPF",
  ];

  const makeup = [
    "Foundation oder Tint",
    "Concealer",
    "Mascara",
    "Blush / Bronzer",
    "1–2 Lippenstifte",
  ];

  const businessSmart = trip.type === "business"
    ? ["Laptop", "Ladegerät", "Kamm", "Dokumente", "Notizbuch", "Pflege light"]
    : [];

  const forgetMe = ["Kamm", "Ladegeräte", "Schmuck", "Dokumente", "Powerbank"];

  return {
    wardrobe,
    shoes,
    jewelry: jewelryModes[trip.jewelryMode]?.items || jewelryModes.balanced.items,
    skincare,
    makeup,
    businessSmart,
    extras,
    oscar: trip.includeOscar ? oscarPack : [],
    forgetMe,
  };
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8f0eb 0%, #f4dfe7 38%, #efe7dc 68%, #f6f2ed 100%)",
    color: "#231815",
    fontFamily: "Arial, sans-serif",
    padding: "22px",
  },
  container: {
    maxWidth: "1320px",
    margin: "0 auto",
  },
  hero: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.88), rgba(255,245,246,0.9))",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 12px 34px rgba(94,58,73,0.10)",
    marginBottom: "20px",
    border: "1px solid rgba(170,120,138,0.14)",
  },
  heroTag: {
    display: "inline-block",
    background: "#7a4457",
    color: "white",
    borderRadius: "999px",
    padding: "8px 12px",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.03em",
    marginBottom: "10px",
  },
  shell: {
    display: "grid",
    gridTemplateColumns: "340px 1fr",
    gap: "20px",
    alignItems: "start",
  },
  card: {
    background: "rgba(255,255,255,0.9)",
    borderRadius: "26px",
    padding: "20px",
    boxShadow: "0 10px 28px rgba(94,58,73,0.08)",
    border: "1px solid rgba(170,120,138,0.12)",
  },
  darkCard: {
    background: "linear-gradient(180deg, #2d1c22, #211518)",
    color: "white",
    borderRadius: "26px",
    padding: "20px",
    boxShadow: "0 14px 32px rgba(0,0,0,0.18)",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: 700,
    marginBottom: "12px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid #decfce",
    marginBottom: "10px",
    boxSizing: "border-box",
    fontSize: "14px",
    background: "white",
  },
  inputDark: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.15)",
    marginBottom: "10px",
    boxSizing: "border-box",
    fontSize: "14px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
  },
  button: {
    background: "linear-gradient(135deg, #7a4457, #b6778d)",
    color: "white",
    border: "none",
    borderRadius: "14px",
    padding: "12px 16px",
    cursor: "pointer",
    fontWeight: 700,
  },
  buttonFull: {
    width: "100%",
    background: "linear-gradient(135deg, #d2a35d, #b6778d)",
    color: "white",
    border: "none",
    borderRadius: "14px",
    padding: "12px 16px",
    cursor: "pointer",
    fontWeight: 700,
  },
  softButton: {
    background: "#f0e2db",
    color: "#4e313a",
    border: "none",
    borderRadius: "12px",
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: 700,
  },
  tripButton: {
    width: "100%",
    textAlign: "left",
    padding: "14px",
    borderRadius: "18px",
    border: "1px solid #ead7d5",
    background: "white",
    marginBottom: "10px",
    cursor: "pointer",
  },
  tripButtonActive: {
    width: "100%",
    textAlign: "left",
    padding: "14px",
    borderRadius: "18px",
    border: "1px solid #7a4457",
    background: "linear-gradient(135deg, #7a4457, #b6778d)",
    color: "white",
    marginBottom: "10px",
    cursor: "pointer",
  },
  tabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "16px",
  },
  tab: {
    border: "1px solid #ead7d5",
    background: "rgba(255,255,255,0.92)",
    borderRadius: "999px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 700,
    color: "#553540",
  },
  tabActive: {
    border: "1px solid #7a4457",
    background: "linear-gradient(135deg, #7a4457, #b6778d)",
    color: "white",
    borderRadius: "999px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: 700,
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "12px",
    marginBottom: "16px",
  },
  statBox: {
    background: "linear-gradient(180deg, #fff6f4, #f5ece6)",
    borderRadius: "18px",
    padding: "14px",
    border: "1px solid #efddd8",
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "10px",
    padding: "12px",
    borderRadius: "14px",
    border: "1px solid #efddd8",
    background: "white",
    marginBottom: "10px",
  },
  capsuleSection: {
    background: "linear-gradient(180deg, #fff7f5, #fcf0ed)",
    borderRadius: "20px",
    padding: "14px",
    border: "1px solid #efddd8",
    marginBottom: "14px",
  },
  badge: {
    display: "inline-block",
    background: "#f1e0db",
    color: "#6a4350",
    borderRadius: "999px",
    padding: "6px 10px",
    fontSize: "12px",
    marginRight: "8px",
    marginBottom: "8px",
    fontWeight: 700,
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  small: {
    fontSize: "13px",
    color: "#735c63",
  },
};

export default function App() {
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const [tripForm, setTripForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    type: "city",
    hybrid: false,
    jewelryMode: "balanced",
    budget: "",
    includeOscar: false,
  });

  const [packItem, setPackItem] = useState("");
  const [expenseForm, setExpenseForm] = useState({ title: "", amount: "", category: "Hotel" });
  const [diaryText, setDiaryText] = useState("");
  const [bookingForm, setBookingForm] = useState({ type: "Flug", title: "", ref: "", notes: "" });
  const [outfitForm, setOutfitForm] = useState({ day: "Tag 1", look: "", notes: "" });
  const [planForm, setPlanForm] = useState({ day: "Tag 1", time: "", title: "", notes: "" });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      setTrips(saved.trips || []);
      setSelectedTripId(saved.selectedTripId || saved.trips?.[0]?.id || null);
    } catch {
      setTrips([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ trips, selectedTripId }));
  }, [trips, selectedTripId]);

  const selectedTrip = useMemo(() => trips.find((trip) => trip.id === selectedTripId) || null, [trips, selectedTripId]);

  const totalSpent = useMemo(() => (selectedTrip?.expenses || []).reduce((sum, item) => sum + Number(item.amount || 0), 0), [selectedTrip]);
  const budgetLeft = Number(selectedTrip?.budget || 0) - totalSpent;
  const capsule = useMemo(() => (selectedTrip ? buildCapsule(selectedTrip) : null), [selectedTrip]);

  const countdown = useMemo(() => {
    if (!selectedTrip?.startDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(selectedTrip.startDate);
    start.setHours(0, 0, 0, 0);
    return Math.ceil((start - today) / (1000 * 60 * 60 * 24));
  }, [selectedTrip]);

  function updateSelectedTrip(updater) {
    setTrips((prev) => prev.map((trip) => (trip.id === selectedTripId ? updater(trip) : trip)));
  }

  function createTrip() {
    if (!tripForm.title || !tripForm.destination) return;
    const newTrip = {
      id: uid(),
      ...tripForm,
      budget: Number(tripForm.budget || 0),
      checklist: [],
      expenses: [],
      diary: [],
      bookings: [],
      outfits: [],
      plans: [],
    };

    const cap = buildCapsule(newTrip);
    const initialChecklist = [
      ...cap.wardrobe,
      ...cap.shoes,
      ...cap.jewelry,
      ...cap.skincare,
      ...cap.makeup,
      ...cap.businessSmart,
      ...cap.extras,
      ...cap.oscar,
      ...cap.forgetMe,
    ].map((text) => ({ id: uid(), text, done: false }));

    newTrip.checklist = initialChecklist;

    setTrips([newTrip, ...trips]);
    setSelectedTripId(newTrip.id);
    setActiveTab("overview");
    setTripForm({
      title: "",
      destination: "",
      startDate: "",
      endDate: "",
      type: "city",
      hybrid: false,
      jewelryMode: "balanced",
      budget: "",
      includeOscar: false,
    });
  }

  function deleteTrip(id) {
    const next = trips.filter((trip) => trip.id !== id);
    setTrips(next);
    if (selectedTripId === id) setSelectedTripId(next[0]?.id || null);
  }

  function addPackItem() {
    if (!packItem.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: [...trip.checklist, { id: uid(), text: packItem.trim(), done: false }],
    }));
    setPackItem("");
  }

  function toggleChecklist(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    }));
  }

  function removeChecklist(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.filter((item) => item.id !== id),
    }));
  }

  function addExpense() {
    if (!expenseForm.title || !expenseForm.amount) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      expenses: [{ id: uid(), ...expenseForm, amount: Number(expenseForm.amount) }, ...trip.expenses],
    }));
    setExpenseForm({ title: "", amount: "", category: "Hotel" });
  }

  function removeExpense(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      expenses: trip.expenses.filter((item) => item.id !== id),
    }));
  }

  function addDiaryEntry() {
    if (!diaryText.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      diary: [{ id: uid(), text: diaryText.trim(), createdAt: new Date().toLocaleString("de-DE") }, ...trip.diary],
    }));
    setDiaryText("");
  }

  function addBooking() {
    if (!bookingForm.title.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      bookings: [{ id: uid(), ...bookingForm }, ...(trip.bookings || [])],
    }));
    setBookingForm({ type: "Flug", title: "", ref: "", notes: "" });
  }

  function removeBooking(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      bookings: trip.bookings.filter((item) => item.id !== id),
    }));
  }

  function addOutfit() {
    if (!outfitForm.look.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      outfits: [{ id: uid(), ...outfitForm }, ...(trip.outfits || [])],
    }));
    setOutfitForm({ day: "Tag 1", look: "", notes: "" });
  }

  function removeOutfit(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      outfits: trip.outfits.filter((item) => item.id !== id),
    }));
  }

  function addPlanItem() {
    if (!planForm.title.trim()) return;
    updateSelectedTrip((trip) => ({
      ...trip,
      plans: [{ id: uid(), ...planForm }, ...(trip.plans || [])],
    }));
    setPlanForm({ day: "Tag 1", time: "", title: "", notes: "" });
  }

  function removePlanItem(id) {
    updateSelectedTrip((trip) => ({
      ...trip,
      plans: trip.plans.filter((item) => item.id !== id),
    }));
  }

  const byCategory = useMemo(() => {
    const map = {};
    budgetCategories.forEach((cat) => {
      map[cat] = 0;
    });
    (selectedTrip?.expenses || []).forEach((item) => {
      map[item.category] = (map[item.category] || 0) + Number(item.amount || 0);
    });
    return map;
  }, [selectedTrip]);

  const doneCount = selectedTrip ? selectedTrip.checklist.filter((item) => item.done).length : 0;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.hero}>
          <div style={styles.heroTag}>SONIA PRIVATE DELUXE</div>
          <h1 style={{ margin: 0, fontSize: 34 }}>Deine Reise-App. Stilvoll, praktisch, komplett.</h1>
          <p style={{ color: "#6f5960", lineHeight: 1.7, maxWidth: 860 }}>
            Trips, Capsule Wardrobe, Packliste, Budget, Buchungen, Tagebuch, Tagesplan und Oscar-Extras – alles in einer eleganteren Version, die im normalen React-/Stackblitz-Setup läuft.
          </p>
        </div>

        <div style={styles.shell}>
          <div>
            <div style={styles.darkCard}>
              <div style={styles.sectionTitle}>Neuen Trip anlegen</div>
              <input style={styles.inputDark} placeholder="Trip-Name" value={tripForm.title} onChange={(e) => setTripForm({ ...tripForm, title: e.target.value })} />
              <input style={styles.inputDark} placeholder="Destination" value={tripForm.destination} onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })} />
              <input style={styles.inputDark} type="date" value={tripForm.startDate} onChange={(e) => setTripForm({ ...tripForm, startDate: e.target.value })} />
              <input style={styles.inputDark} type="date" value={tripForm.endDate} onChange={(e) => setTripForm({ ...tripForm, endDate: e.target.value })} />
              <select style={styles.inputDark} value={tripForm.type} onChange={(e) => setTripForm({ ...tripForm, type: e.target.value })}>
                <option value="city">Städtetrip</option>
                <option value="business">Business</option>
                <option value="beach">Strand</option>
              </select>
              <select style={styles.inputDark} value={tripForm.jewelryMode} onChange={(e) => setTripForm({ ...tripForm, jewelryMode: e.target.value })}>
                <option value="low">Low Profile</option>
                <option value="balanced">Balanced</option>
                <option value="statement">Statement</option>
              </select>
              <input style={styles.inputDark} type="number" placeholder="Budget in €" value={tripForm.budget} onChange={(e) => setTripForm({ ...tripForm, budget: e.target.value })} />
              <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <input type="checkbox" checked={tripForm.hybrid} onChange={(e) => setTripForm({ ...tripForm, hybrid: e.target.checked })} />
                Hybrid (City + Beach)
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <input type="checkbox" checked={tripForm.includeOscar} onChange={(e) => setTripForm({ ...tripForm, includeOscar: e.target.checked })} />
                Oscar kommt mit
              </label>
              <button style={styles.buttonFull} onClick={createTrip}>Trip speichern</button>
            </div>

            <div style={{ ...styles.card, marginTop: 20 }}>
              <div style={styles.sectionTitle}>Meine Trips</div>
              {trips.length === 0 ? (
                <div style={styles.small}>Noch kein Trip angelegt.</div>
              ) : (
                trips.map((trip) => (
                  <div key={trip.id}>
                    <button style={selectedTripId === trip.id ? styles.tripButtonActive : styles.tripButton} onClick={() => setSelectedTripId(trip.id)}>
                      <div style={{ fontWeight: 700 }}>{trip.title}</div>
                      <div style={{ fontSize: 13, opacity: 0.85 }}>{trip.destination}</div>
                      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>{trip.startDate || "ohne Datum"}{trip.endDate ? ` bis ${trip.endDate}` : ""}</div>
                      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>{tripTypes[trip.type]?.label}{trip.hybrid ? " + Hybrid" : ""}</div>
                    </button>
                    <button style={{ ...styles.softButton, marginBottom: 12 }} onClick={() => deleteTrip(trip.id)}>Löschen</button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            {!selectedTrip ? (
              <div style={styles.card}>
                <h2>Noch kein Trip ausgewählt</h2>
                <p style={styles.small}>Lege links deinen ersten Trip an. Dann bekommst du sofort deine komplette Deluxe-Reise-App pro Reise.</p>
              </div>
            ) : (
              <>
                <div style={styles.tabs}>
                  {[
                    ["overview", "Übersicht"],
                    ["capsule", "Capsule"],
                    ["pack", "Packliste"],
                    ["budget", "Budget"],
                    ["bookings", "Buchungen"],
                    ["style", "Looks & Plan"],
                    ["diary", "Tagebuch"],
                  ].map(([key, label]) => (
                    <button key={key} style={activeTab === key ? styles.tabActive : styles.tab} onClick={() => setActiveTab(key)}>{label}</button>
                  ))}
                </div>

                {activeTab === "overview" && (
                  <div style={styles.card}>
                    <div style={styles.statGrid}>
                      <div style={styles.statBox}><strong>Destination</strong><br />{selectedTrip.destination}</div>
                      <div style={styles.statBox}><strong>Typ</strong><br />{tripTypes[selectedTrip.type]?.label}{selectedTrip.hybrid ? " + Hybrid" : ""}</div>
                      <div style={styles.statBox}><strong>Budget übrig</strong><br />{formatMoney(budgetLeft)}</div>
                      <div style={styles.statBox}><strong>Packstatus</strong><br />{doneCount}/{selectedTrip.checklist.length}</div>
                      <div style={styles.statBox}><strong>Countdown</strong><br />{countdown === null ? "—" : countdown > 0 ? `${countdown} Tage` : countdown === 0 ? "Heute" : "läuft"}</div>
                    </div>
                    <div>
                      <span style={styles.badge}>{jewelryModes[selectedTrip.jewelryMode]?.label}</span>
                      <span style={styles.badge}>{selectedTrip.includeOscar ? "Mit Oscar" : "Ohne Oscar"}</span>
                      {selectedTrip.hybrid && <span style={styles.badge}>City + Beach</span>}
                    </div>
                  </div>
                )}

                {activeTab === "capsule" && capsule && (
                  <div style={styles.card}>
                    <div style={styles.sectionTitle}>Deine Capsule</div>
                    {[
                      ["Wardrobe", capsule.wardrobe],
                      ["Schuhe", capsule.shoes],
                      ["Schmuck", capsule.jewelry],
                      ["Skincare", capsule.skincare],
                      ["Make-up", capsule.makeup],
                      ["Business Smart", capsule.businessSmart],
                      ["Extras", capsule.extras],
                      ["Oscar", capsule.oscar],
                      ["Vergesse ich immer", capsule.forgetMe],
                    ].map(([title, items]) => (
                      items && items.length > 0 ? (
                        <div key={title} style={styles.capsuleSection}>
                          <div style={{ fontWeight: 700, marginBottom: 8 }}>{title}</div>
                          {items.map((item, index) => (
                            <div key={index} style={{ marginBottom: 6 }}>{item}</div>
                          ))}
                        </div>
                      ) : null
                    ))}
                  </div>
                )}

                {activeTab === "pack" && (
                  <div style={styles.card}>
                    <div style={styles.sectionTitle}>Packliste</div>
                    <input style={styles.input} placeholder="Eigenen Punkt ergänzen" value={packItem} onChange={(e) => setPackItem(e.target.value)} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addPackItem}>Hinzufügen</button>
                    {selectedTrip.checklist.map((item) => (
                      <div key={item.id} style={styles.listItem}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <input type="checkbox" checked={item.done} onChange={() => toggleChecklist(item.id)} />
                          <span style={{ textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
                        </div>
                        <button style={styles.softButton} onClick={() => removeChecklist(item.id)}>X</button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "budget" && (
                  <div style={styles.card}>
                    <div style={styles.sectionTitle}>Budget</div>
                    <input style={styles.input} placeholder="Ausgabe" value={expenseForm.title} onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })} />
                    <input style={styles.input} type="number" placeholder="Betrag" value={expenseForm.amount} onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })} />
                    <select style={styles.input} value={expenseForm.category} onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}>
                      {budgetCategories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addExpense}>Speichern</button>
                    <div style={styles.statGrid}>
                      {budgetCategories.map((cat) => (
                        <div key={cat} style={styles.statBox}><strong>{cat}</strong><br />{formatMoney(byCategory[cat])}</div>
                      ))}
                    </div>
                    {(selectedTrip.expenses || []).map((item) => (
                      <div key={item.id} style={styles.listItem}>
                        <div>
                          <strong>{item.title}</strong><br />
                          <span style={styles.small}>{item.category}</span>
                        </div>
                        <div>
                          <strong>{formatMoney(item.amount)}</strong>{" "}
                          <button style={styles.softButton} onClick={() => removeExpense(item.id)}>X</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "bookings" && (
                  <div style={styles.card}>
                    <div style={styles.sectionTitle}>Buchungen</div>
                    <select style={styles.input} value={bookingForm.type} onChange={(e) => setBookingForm({ ...bookingForm, type: e.target.value })}>
                      {bookingTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                    </select>
                    <input style={styles.input} placeholder="Titel" value={bookingForm.title} onChange={(e) => setBookingForm({ ...bookingForm, title: e.target.value })} />
                    <input style={styles.input} placeholder="Referenz" value={bookingForm.ref} onChange={(e) => setBookingForm({ ...bookingForm, ref: e.target.value })} />
                    <textarea style={{ ...styles.input, minHeight: 100 }} placeholder="Notizen" value={bookingForm.notes} onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addBooking}>Buchung speichern</button>
                    {(selectedTrip.bookings || []).map((item) => (
                      <div key={item.id} style={styles.listItem}>
                        <div>
                          <div style={styles.small}>{item.type}</div>
                          <strong>{item.title}</strong>
                          {item.ref ? <div style={{ fontSize: 13, marginTop: 4 }}>Ref: {item.ref}</div> : null}
                          {item.notes ? <div style={{ fontSize: 13, marginTop: 4 }}>{item.notes}</div> : null}
                        </div>
                        <button style={styles.softButton} onClick={() => removeBooking(item.id)}>X</button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "style" && (
                  <div style={styles.twoCol}>
                    <div style={styles.card}>
                      <div style={styles.sectionTitle}>Outfit-Planer</div>
                      <input style={styles.input} placeholder="Tag, z. B. Tag 1" value={outfitForm.day} onChange={(e) => setOutfitForm({ ...outfitForm, day: e.target.value })} />
                      <input style={styles.input} placeholder="Look" value={outfitForm.look} onChange={(e) => setOutfitForm({ ...outfitForm, look: e.target.value })} />
                      <textarea style={{ ...styles.input, minHeight: 100 }} placeholder="Notizen" value={outfitForm.notes} onChange={(e) => setOutfitForm({ ...outfitForm, notes: e.target.value })} />
                      <button style={{ ...styles.button, marginBottom: 16 }} onClick={addOutfit}>Look speichern</button>
                      {(selectedTrip.outfits || []).map((item) => (
                        <div key={item.id} style={styles.listItem}>
                          <div>
                            <div style={styles.small}>{item.day}</div>
                            <strong>{item.look}</strong>
                            {item.notes ? <div style={{ fontSize: 13, marginTop: 4 }}>{item.notes}</div> : null}
                          </div>
                          <button style={styles.softButton} onClick={() => removeOutfit(item.id)}>X</button>
                        </div>
                      ))}
                    </div>

                    <div style={styles.card}>
                      <div style={styles.sectionTitle}>Tagesplan</div>
                      <input style={styles.input} placeholder="Tag" value={planForm.day} onChange={(e) => setPlanForm({ ...planForm, day: e.target.value })} />
                      <input style={styles.input} placeholder="Uhrzeit" value={planForm.time} onChange={(e) => setPlanForm({ ...planForm, time: e.target.value })} />
                      <input style={styles.input} placeholder="Plan / Termin" value={planForm.title} onChange={(e) => setPlanForm({ ...planForm, title: e.target.value })} />
                      <textarea style={{ ...styles.input, minHeight: 100 }} placeholder="Notizen" value={planForm.notes} onChange={(e) => setPlanForm({ ...planForm, notes: e.target.value })} />
                      <button style={{ ...styles.button, marginBottom: 16 }} onClick={addPlanItem}>Tagespunkt speichern</button>
                      {(selectedTrip.plans || []).map((item) => (
                        <div key={item.id} style={styles.listItem}>
                          <div>
                            <div style={styles.small}>{item.day}{item.time ? ` • ${item.time}` : ""}</div>
                            <strong>{item.title}</strong>
                            {item.notes ? <div style={{ fontSize: 13, marginTop: 4 }}>{item.notes}</div> : null}
                          </div>
                          <button style={styles.softButton} onClick={() => removePlanItem(item.id)}>X</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "diary" && (
                  <div style={styles.card}>
                    <div style={styles.sectionTitle}>Reisetagebuch</div>
                    <textarea style={{ ...styles.input, minHeight: 120 }} placeholder="Notiz, Erinnerung, Adresse, Restaurant, Moment ..." value={diaryText} onChange={(e) => setDiaryText(e.target.value)} />
                    <button style={{ ...styles.button, marginBottom: 16 }} onClick={addDiaryEntry}>Eintrag speichern</button>
                    {(selectedTrip.diary || []).map((entry) => (
                      <div key={entry.id} style={styles.listItem}>
                        <div>
                          <div style={styles.small}>{entry.createdAt}</div>
                          <div>{entry.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
