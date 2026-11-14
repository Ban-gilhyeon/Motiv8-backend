import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { createHash } from "node:crypto";

export type AuthTokens = {
  readonly accessToken: string;
  readonly refreshToken: string;
};

@Injectable()
export class TokenIssuer {
  constructor(private readonly jwtService: JwtService, private readonly configService: ConfigService) {}

  async issue(userId: string): Promise<AuthTokens> {
    const accessToken = await this.jwtService.signAsync(
      { sub: userId },
      { expiresIn: "15m" },
    );
    const refreshToken = await this.jwtService.signAsync(
      { sub: userId, type: "refresh", jti: crypto.randomUUID() },
      {
        expiresIn: "30d",
        secret: this.configService.getOrThrow<string>("JWT_REFRESH_SECRET"),
      },
    );

    return { accessToken, refreshToken };
  }

  verifyRefreshToken(token: string): { userId: string } {
    const payload = this.jwtService.verify<{ sub: string }>(token, {
      secret: this.configService.getOrThrow<string>("JWT_REFRESH_SECRET"),
    });
    return { userId: payload.sub };
  }

  hashRefreshToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }

  refreshTokenExpiresAt(): Date {
    return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
}
