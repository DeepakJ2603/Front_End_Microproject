import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler);

export default function IssuesTrendChart({ metrics = [] }) {
  const last7 = [...metrics].slice(0,7).reverse();
  if (last7.length === 0) return <p className="text-muted text-center py-4">No issues data yet.</p>;
  const data = {
    labels: last7.map(m => m.metricDate),
    datasets: [{ label:"Issues", data:last7.map(m=>m.issuesCount||0),
      borderColor:"#4caf50", backgroundColor:"rgba(76,175,80,0.15)", tension:0.4, fill:true, pointRadius:5 }]
  };
  return <Line data={data} options={{ responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }} />;
}