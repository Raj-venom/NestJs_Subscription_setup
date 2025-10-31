import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { NoteModule } from './note/note.module';
import { PlanModule } from './plan/plan.module';
import { FeatureModule } from './feature/feature.module';
import { SubscriptionModule } from './subscription/subscription.module';

@Module({
  imports: [ConfigModule.forRoot(), UserModule, AuthModule, NoteModule, FeatureModule, PlanModule, SubscriptionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
