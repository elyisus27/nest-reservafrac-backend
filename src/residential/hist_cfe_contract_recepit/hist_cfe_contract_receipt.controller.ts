import { Controller, Get, Post, Body, Patch, Param, Delete, ParseArrayPipe, Query } from '@nestjs/common';
import { HistCfeContractReceiptService } from './hist_cfe_contract_receipt.service';
import { CreateHistCfeContractRecepitDto } from './dto/create-hist_cfe_contract_recepit.dto';
import { UpdateHistCfeContractRecepitDto } from './dto/update-hist_cfe_contract_recepit.dto';

@Controller('hist-cfe-contract-receipt')
export class HistCfeContractReceiptController {
  constructor(private readonly histCfeContractReceiptService: HistCfeContractReceiptService) { }


  @Get('chartHistory')
  chartHistory(
    @Query('contractIds', new ParseArrayPipe({ items: Number, separator: ',' }))
    contractIds: number[],
    @Query('start') start: string,
    @Query('end') end: string,
  ) {
    
    return this.histCfeContractReceiptService.getChartHistory({ contractIds, start, end });
  }


  @Post()
  create(@Body() createHistCfeContractRecepitDto: CreateHistCfeContractRecepitDto) {
    return this.histCfeContractReceiptService.create(createHistCfeContractRecepitDto);
  }

  @Get()
  findAll() {
    return this.histCfeContractReceiptService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.histCfeContractReceiptService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHistCfeContractRecepitDto: UpdateHistCfeContractRecepitDto) {
    return this.histCfeContractReceiptService.update(+id, updateHistCfeContractRecepitDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.histCfeContractReceiptService.remove(+id);
  }

}
