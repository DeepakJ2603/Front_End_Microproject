import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend, Filler } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend, Filler);

export default function PRLineChart({ metrics = [] }) {
  const last7 = [...metrics].slice(0,7).reverse();
  if (last7.length === 0) return <p className="text-muted text-center py-4">No PR data yet.</p>;
  const data = {
    labels: last7.map(m => m.metricDate),
    datasets: [{ label:"Pull Requests", data:last7.map(m=>m.prsCount||0),
      borderColor:"#ff4b7d", backgroundColor:"rgba(255,75,125,0.15)", tension:0.4, fill:true, pointRadius:5 }]
  };
  return <Line data={data} options={{ responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }} />;
}