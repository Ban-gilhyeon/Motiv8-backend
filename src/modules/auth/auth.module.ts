import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthService } from "./application/auth.service";
import { PasswordHasher } from "./application/components/password-hasher";
import { TokenIssuer } from "./application/components/token-issuer";
import { AuthController } from "./presentation/auth.controller";
import {
  USER_REPOSITORY,
} from "./domain/repositories/user-repository.port";
import { REFRESH_TOKEN_REPOSITORY } from "./domain/repositories/refresh-token-repository.port";
import { PrismaModule } from "../../common/database/prisma.module";
import { PrismaUserRepository } from "./infrastructure/prisma/prisma-user.repository";
import { PrismaRefreshTokenRepository } from "./infrastructure/prisma/prisma-refresh-token.repository";
import { JwtStrategy } from "./infrastructure/jwt/jwt.strategy";
import { ProfileModule } from "../profile/profile.module";

@Module({
  imports: [
    PassportModule,
    ProfileModule,
    PrismaModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>("JWT_ACCESS_SECRET"),
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    PasswordHasher,
    TokenIssuer,
    JwtStrategy,
    PrismaUserRepository,
    PrismaRefreshTokenRepository,
    { provide: USER_REPOSITORY, useExisting: PrismaUserRepository },
    {
      provide: REFRESH_TOKEN_REPOSITORY,
      useExisting: PrismaRefreshTokenRepository,
    },
  ],
  exports: [AuthService, JwtModule],
})
export class AuthModule {}
