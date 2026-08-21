import { PartialType } from "@nestjs/swagger";
import { CreatecoursDto } from "./create-cours.dto";

export class UpdateCoursDto extends PartialType(CreatecoursDto) {}