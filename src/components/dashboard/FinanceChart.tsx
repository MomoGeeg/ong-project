import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { month: 'Jan', expenses: 45000, budget: 50000 },
  { month: 'Fév', expenses: 52000, budget: 50000 },
  { month: 'Mar', expenses: 48000, budget: 50000 },
  { month: 'Avr', expenses: 61000, budget: 55000 },
  { month: 'Mai', expenses: 55000, budget: 55000 },
  { month: 'Juin', expenses: 67000, budget: 60000 },
];

export const FinanceChart = () => {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">Dépenses vs Budget</h3>
        <p className="text-sm text-muted-foreground">Comparaison mensuelle (2024)</p>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="month"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(var(--border))' }}
            />
            <YAxis
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(var(--border))' }}
              tickFormatter={(value) => `${value / 1000}k€`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value: number) => [`${value.toLocaleString()}€`, '']}
            />
            <Legend />
            <Bar
              dataKey="expenses"
              name="Dépenses"
              fill="hsl(var(--chart-1))"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="budget"
              name="Budget"
              fill="hsl(var(--chart-2))"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
