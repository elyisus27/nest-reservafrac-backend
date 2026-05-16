import { PartialType } from '@nestjs/swagger';
import { CreateHistCfeContractRecepitDto } from './create-hist_cfe_contract_recepit.dto';

export class UpdateHistCfeContractRecepitDto extends PartialType(CreateHistCfeContractRecepitDto) {}
