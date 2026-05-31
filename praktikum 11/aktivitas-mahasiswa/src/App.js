import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {
  const [activities, setActivities] = useState([]);
  const [activityInput, setActivityInput] = useState("");

  const addActivity = () => {
    if (activityInput.trim() === "") {
      return;
    }

    setActivities([...activities, activityInput]);
    setActivityInput("");
  };

  const deleteActivity = (index) => {
    const updatedActivities = activities.filter(
      (_, i) => i !== index
    );

    setActivities(updatedActivities);
  };

  return (
  <div
    style={{
      maxWidth: "500px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    }}
  >
    <h1>Daftar Aktivitas Mahasiswa</h1>

    <div>
      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={activityInput}
        onChange={(e) => setActivityInput(e.target.value)}
        style={{
          padding: "8px",
          width: "70%",
          marginRight: "10px",
        }}
      />

      <button
        onClick={addActivity}
        style={{
          padding: "8px 15px",
        }}
      >
        Tambah
      </button>
    </div>

    <hr />

    {activities.length === 0 ? (
      <p>Belum ada aktivitas</p>
    ) : (
      <ul>
        {activities.map((activity, index) => (
          <ActivityItem
            key={index}
            activity={activity}
            onDelete={() => deleteActivity(index)}
          />
        ))}
      </ul>
    )}
  </div>
);
}

export default App;