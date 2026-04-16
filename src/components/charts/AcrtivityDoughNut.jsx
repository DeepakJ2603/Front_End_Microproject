import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function ActivityDoughnut({ commits=0, prs=0, issues=0 }) {
  if (commits+prs+issues === 0) return <p className="text-muted text-center py-4">No activity yet.</p>;
  const data = {
    labels: ["Commits","Pull Requests","Issues"],
    datasets: [{ data:[commits,prs,issues], backgroundColor:["#6a0dad","#ff4b7d","#4caf50"], borderWidth:0 }]
  };
  return <Doughnut data={data} options={{ responsive:true, cutout:"68%", plugins:{legend:{position:"bottom"}} }} />;
}