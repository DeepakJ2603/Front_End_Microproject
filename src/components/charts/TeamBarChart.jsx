import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function TeamBarChart({ teams = [] }) {
  if (teams.length === 0) return <p className="text-muted text-center py-4">No teams yet.</p>;
  const data = {
    labels: teams.map(t => t.name),
    datasets: [{ label:"Team Score", data:teams.map(t=>t.totalProductivityScore||0),
      backgroundColor:"rgba(106,13,173,0.65)", borderColor:"#6a0dad", borderWidth:2, borderRadius:6 }]
  };
  return <Bar data={data} options={{ responsive:true, indexAxis:"y", plugins:{legend:{display:false}}, scales:{x:{beginAtZero:true}} }} />;
}