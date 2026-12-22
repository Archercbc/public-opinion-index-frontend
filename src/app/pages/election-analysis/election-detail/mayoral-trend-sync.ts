import type { ChartType, Plugin } from 'chart.js';

export interface MayoralTrendDay {
  date: string;
  count: number;
  cumulative: number;
}

export interface MayoralTrendPoint {
  date: string;
  daily_comments?: number;
  total_count?: number;
  positive?: number;
  negative?: number;
  sentiment_counts?: Record<string, number>;
}

export function mayoralDailyCounts(points: readonly MayoralTrendPoint[]): Map<string, number> {
  const counts = new Map<string, number>();
  const byDate = new Map(points.filter(point => /^\d{4}-\d{2}-\d{2}$/.test(point.date)
    && Number.isFinite(Date.parse(point.date))).map(point => [point.date, point]));
  let previousTotal = 0;
  for (const [date, point] of [...byDate].sort(([a], [b]) => a.localeCompare(b))) {
    const total = point.total_count ?? previousTotal;
    const count = point.daily_comments ?? Math.max(0, total - previousTotal);
    counts.set(date, Number.isFinite(count) ? Math.max(0, count) : 0);
    previousTotal = point.total_count ?? previousTotal + count;
  }
  return counts;
}

export function summarizeMayoralPeriod(points: readonly MayoralTrendPoint[], startDate: string, endDate: string) {
  const byDate = new Map(points.map(point => [point.date, point]));
  let total = 0;
  let positive = 0;
  let negative = 0;
  let previousPositive = 0;
  let previousNegative = 0;
  const periodPoints: MayoralTrendPoint[] = [];

  for (const [date, count] of mayoralDailyCounts(points)) {
    if (date > endDate) break;
    const point = byDate.get(date)!;
    const nextPositive = point.positive ?? point.sentiment_counts?.['positive'] ?? previousPositive;
    const nextNegative = point.negative ?? point.sentiment_counts?.['negative'] ?? previousNegative;
    if (date >= startDate) {
      total += count;
      positive += Math.max(0, nextPositive - previousPositive);
      negative += Math.max(0, nextNegative - previousNegative);
      periodPoints.push({ date, daily_comments: count, total_count: total, positive, negative });
    }
    previousPositive = nextPositive;
    previousNegative = nextNegative;
  }
  return { total, positive, negative, points: periodPoints };
}

export const MAYORAL_ELECTION_MARK_COLOR = '#fda4a4';
export const MAYORAL_PEAK_MARK_COLOR = '#fbbf67';

const dayInMilliseconds = 86_400_000;

export function buildMayoralTrendDays(counts: ReadonlyMap<string, number>, markers: readonly string[]): MayoralTrendDay[] {
  if (!counts.size) return [];

  const boundaries = [...counts.keys(), ...markers].sort();
  const first = Date.parse(boundaries[0]);
  const last = Date.parse(boundaries[boundaries.length - 1]);
  const days: MayoralTrendDay[] = [];
  let cumulative = 0;

  for (let time = first; time <= last; time += dayInMilliseconds) {
    const date = new Date(time).toISOString().slice(0, 10);
    const count = counts.get(date) ?? 0;
    cumulative += count;
    days.push({ date, count, cumulative });
  }

  return days;
}

export function createMayoralTrendMarkers<T extends ChartType>(
  getDates: () => { electionDay: string; peak: string | undefined; selected: string | undefined }
): Plugin<T> {
  return {
    id: 'mayoral-trend-markers',
    afterDatasetsDraw(chart) {
      const labels = chart.data.labels ?? [];
      const scale = chart.scales['x'];
      const area = chart.chartArea;
      if (!labels.length || !scale || !area) return;

      const { electionDay, peak, selected } = getDates();
      const { ctx } = chart;
      const draw = (date: string | undefined, color: string, dash: number[], offset = 0) => {
        if (!date) return;
        const index = labels.indexOf(date);
        if (index < 0) return;
        const actualX = scale.getPixelForValue(index);
        const x = Math.min(area.right, Math.max(area.left, actualX + offset));

        ctx.strokeStyle = color;
        ctx.lineWidth = dash.length ? 1.5 : 1;
        ctx.setLineDash(dash);
        ctx.beginPath();
        ctx.moveTo(x, area.top);
        ctx.lineTo(x, area.bottom);
        ctx.stroke();

        if (dash.length) {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, area.top + 4, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      ctx.save();
      draw(selected, 'rgba(242, 250, 248, .82)', []);
      draw(electionDay, MAYORAL_ELECTION_MARK_COLOR, [5, 4], electionDay === peak ? -3 : 0);
      draw(peak, MAYORAL_PEAK_MARK_COLOR, [2, 4], electionDay === peak ? 3 : 0);
      ctx.restore();
    }
  };
}
