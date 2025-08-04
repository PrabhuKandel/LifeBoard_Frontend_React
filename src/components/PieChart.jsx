import { PieChart as Chart } from '@mui/x-charts/PieChart';

export default function PieChart({ data, className}) {
  return (
    <div  className={`bg-white p-4 rounded-2xl shadow-sm ${className} `}>
    <Chart
      series={[
        {
        // arcLabel: (item) => `${item.value}`,
          data: data,
        },
      ]}
      width={500}
      height={250}
    />
    </div>

  );
}