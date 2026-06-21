import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { DiagnosisModule } from './modules/diagnosis/diagnosis.module';
import { TemplateModule } from './modules/template/template.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    DatabaseModule,
    DiagnosisModule,
    TemplateModule,
    AiModule,
  ],
})
export class AppModule {}
