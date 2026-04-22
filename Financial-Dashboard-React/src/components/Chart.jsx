import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Chart({ data }) {
  const chartData = {
    labels: data.map(item => item.name),
    datasets: [
      {
        label: "Revenue",
        data: data.map(item => item.value),

        // ✅ ADD THESE COLORS
        // backgroundColor: [
        //   "#4CAF50", // green
        //   "#2196F3", // blue
        //   "#FF9800", // orange
        //   "#9C27B0", // purple
        // ],
        backgroundColor: ["#90CAF9", "#64B5F6", "#42A5F5", "#1E88E5"],

        borderRadius: 6, // rounded bars (modern look)
      }
    ]
  };

  return <Bar data={chartData} />;
}

export default Chart;