import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  Index,
} from 'typeorm';

@Entity('hist_cfe_contract_receipt')
@Unique('uk_contract_period', ['contractId', 'periodStart', 'periodEnd'])
export class HistCfeContractReceipt {

  @PrimaryGeneratedColumn('increment', {
    name: 'receipt_id',
    comment: 'Primary id historical receipt',
  })
  receiptId: number;

  @Index('idx_contract_id')
  @Column({
    type: 'int',
    name: 'contract_id',
    comment: 'Relation with cat_cfe_contract.contract_id',
  })
  contractId: number;

  @Column({
    type: 'tinyint',
    name: 'billing_period_type',
    width: 1,
    default: 1,
    comment: '1=Bimonthly 2=Monthly',
  })
  billingPeriodType: number;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'billing_period',
    nullable: true,
    comment: 'Visual label example ENE-FEB 2026',
  })
  billingPeriod: string;

  @Column({
    type: 'date',
    name: 'period_start',
    comment: 'Real billing start date',
  })
  periodStart: Date;

  @Index('idx_period_end')
  @Column({
    type: 'date',
    name: 'period_end',
    comment: 'Real billing end date',
  })
  periodEnd: Date;

  @Column({
    type: 'smallint',
    name: 'period_year',
    comment: 'Year extracted from period_end',
  })
  periodYear: number;

  @Column({
    type: 'tinyint',
    name: 'period_month',
    width: 2,
    comment: 'Month extracted from period_end 1-12',
  })
  periodMonth: number;

  @Column({
    type: 'smallint',
    name: 'days_billed',
    nullable: true,
    comment: 'Total billed days',
  })
  daysBilled: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'consumption_kwh',
    default: 0,
    comment: 'Energy consumption in kWh',
  })
  consumptionKwh: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'total_amount',
    default: 0,
    comment: 'Total amount to pay MXN',
  })
  totalAmount: number;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'tariff',
    nullable: true,
    comment: 'Tariff example 1C DAC PDBT',
  })
  tariff: string;

  @Column({
    type: 'tinyint',
    name: 'payment_status',
    width: 1,
    default: 1,
    comment: '1=Pending 2=Paid',
  })
  paymentStatus: number;

  @Column({
    type: 'varchar',
    length: 150,
    name: 'receipt_file_name',
    nullable: true,
    comment: 'Original pdf file name',
  })
  receiptFileName: string;

  @Column({
    type: 'mediumtext',
    name: 'raw_text',
    nullable: true,
    comment: 'Parsed raw text from PDF',
  })
  rawText: string;

  @Column({
    type: 'tinyint',
    name: 'tag_active',
    width: 1,
    default: 1,
    comment: '1=Active 0=Inactive',
  })
  tagActive: number;

  @Column({
    type: 'tinyint',
    name: 'tag_delete',
    width: 1,
    default: 0,
    comment: '1=Deleted logical',
  })
  tagDelete: number;

  @Column({
    type: 'int',
    name: 'created_by',
    nullable: true,
    comment: 'User who created record',
  })
  createdBy: number;

  @CreateDateColumn({
    name: 'created_at',
    comment: 'Created datetime',
    nullable: true,
  })
  createdAt: Date;

  @Column({
    type: 'int',
    name: 'updated_by',
    nullable: true,
    comment: 'User who updated record',
  })
  updatedBy: number;

  @UpdateDateColumn({
    name: 'updated_at',
    comment: 'Updated datetime',
    nullable: true,
  })
  updatedAt: Date;
}