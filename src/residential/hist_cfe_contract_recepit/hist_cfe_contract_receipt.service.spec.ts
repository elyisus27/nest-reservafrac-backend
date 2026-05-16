import { Test, TestingModule } from '@nestjs/testing';
import { HistCfeContractRecepitService } from './hist_cfe_contract_receipt.service';

describe('HistCfeContractRecepitService', () => {
  let service: HistCfeContractRecepitService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HistCfeContractRecepitService],
    }).compile();

    service = module.get<HistCfeContractRecepitService>(HistCfeContractRecepitService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
