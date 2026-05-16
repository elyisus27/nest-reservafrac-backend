import { Injectable } from '@nestjs/common';
import { CreateHistCfeContractRecepitDto } from './dto/create-hist_cfe_contract_recepit.dto';
import { UpdateHistCfeContractRecepitDto } from './dto/update-hist_cfe_contract_recepit.dto';
import { GetChartHistoryDto } from './dto/hist_cfe_contract_receipt.dto';
import { Repository } from 'typeorm';

import { InjectRepository } from '@nestjs/typeorm';
import { HistCfeContractReceipt } from './entities/hist_cfe_contract_receipt.entity';

@Injectable()
export class HistCfeContractReceiptService {
  constructor(
    @InjectRepository(HistCfeContractReceipt)
    private histRepo: Repository<HistCfeContractReceipt>,
  ) { }

  async getChartHistory(dto: GetChartHistoryDto) {
    try {
      const { contractIds, start, end } = dto;

      const rows = await this.histRepo
        .createQueryBuilder('h')
        .select([
          'h.contract_id       AS contractId',
          'h.billing_period_type AS billingPeriodType',
          'h.period_start      AS periodStart',
          'h.period_end        AS periodEnd',
          'h.period_year       AS periodYear',
          'h.period_month      AS periodMonth',
          'h.consumption_kwh   AS consumptionKwh',
          'h.total_amount      AS totalAmount',
        ])
        .where('h.contract_id IN (:...ids)', { ids: contractIds })
        .andWhere('h.period_start >= :start', { start })
        .andWhere('h.period_end   <= :end', { end })
        .orderBy('h.contract_id', 'ASC')
        .addOrderBy('h.period_year', 'ASC')
        .addOrderBy('h.period_month', 'ASC')
        .getRawMany();


      // Agrupar por contrato  →  { [contractId]: rows[] }
      const grouped = rows.reduce((acc, row) => {
        const key = row.contractId;
        if (!acc[key]) acc[key] = [];
        acc[key].push({
          periodStart: row.periodStart,
          periodEnd: row.periodEnd,
          periodYear: row.periodYear,
          periodMonth: row.periodMonth,
          consumptionKwh: parseFloat(row.consumptionKwh),
          totalAmount: parseFloat(row.totalAmount),
          billingPeriodType: row.billingPeriodType,
        });
        return acc;
      }, {} as Record<number, any[]>);

      return { success: true, data: grouped };

    } catch (error: any) {
      return { success: false, message: error.message, error };
    }
  }


  create(createHistCfeContractRecepitDto: CreateHistCfeContractRecepitDto) {
    return 'This action adds a new histCfeContractRecepit';
  }

  findAll() {
    return `This action returns all histCfeContractRecepit`;
  }

  findOne(id: number) {
    return `This action returns a #${id} histCfeContractRecepit`;
  }

  update(id: number, updateHistCfeContractRecepitDto: UpdateHistCfeContractRecepitDto) {
    return `This action updates a #${id} histCfeContractRecepit`;
  }

  remove(id: number) {
    return `This action removes a #${id} histCfeContractRecepit`;
  }
}
