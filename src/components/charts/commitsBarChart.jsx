import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function CommitsBarChart({ metrics = [] }) {
  const last7 = [...metrics].slice(0,7).reverse();
  if (last7.length === 0) return <p className="text-muted text-center py-4">No commit data yet.</p>;
  const data = {
    labels: last7.map(m => m.metricDate),
    datasets: [{ label:"Commits", data:last7.map(m=>m.commitsCount||0),
      backgroundColor:"rgba(106,13,173,0.6)", borderColor:"#6a0dad", borderWidth:2, borderRadius:6 }]
  };
  return <Bar data={data} options={{ responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }} />;
}