import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DeveloperBarChart({ developers = [] }) {
  const top8 = [...developers].sort((a,b)=>(b.productivityScore||0)-(a.productivityScore||0)).slice(0,8);
  if (top8.length === 0) return <p className="text-muted text-center py-4">No developer data yet.</p>;
  const data = {
    labels: top8.map(d => d.fullName || d.email),
    datasets: [{ label:"Score", data:top8.map(d=>d.productivityScore||0),
      backgroundColor: top8.map((_,i) => i%2===0?"rgba(106,13,173,0.7)":"rgba(255,75,125,0.7)"), borderRadius:6 }]
  };
  return <Bar data={data} options={{ responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }} />;
}