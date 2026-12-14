import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SummaryCard({ label, value, helperText, icon: Icon }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-slate-600">
          {label}
        </CardTitle>
        {Icon && <Icon className="h-4 w-4 text-teal-700" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        {helperText && (
          <p className="mt-1 text-xs text-slate-500">{helperText}</p>
        )}
      </CardContent>
    </Card>
  );
}
