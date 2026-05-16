import { Module } from '@nestjs/common';
import { HistCfeContractReceiptService } from './hist_cfe_contract_receipt.service';
import { HistCfeContractReceiptController } from './hist_cfe_contract_receipt.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistCfeContractReceipt } from './entities/hist_cfe_contract_receipt.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HistCfeContractReceipt])],
  controllers: [HistCfeContractReceiptController],
  providers: [HistCfeContractReceiptService]
})
export class HistCfeContractReceiptModule {}
