import { Test, TestingModule } from '@nestjs/testing';
import { HistCfeContractRecepitController } from './hist_cfe_contract_receipt.controller';
import { HistCfeContractRecepitService } from './hist_cfe_contract_receipt.service';

describe('HistCfeContractRecepitController', () => {
  let controller: HistCfeContractRecepitController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HistCfeContractRecepitController],
      providers: [HistCfeContractRecepitService],
    }).compile();

    controller = module.get<HistCfeContractRecepitController>(HistCfeContractRecepitController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
