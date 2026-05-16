// get-chart-history.dto.ts
export class GetChartHistoryDto {
  contractIds: number[];   // viene como query: contractIds=1&contractIds=2
  start: string;           // 'YYYY-MM-DD'
  end: string;
}