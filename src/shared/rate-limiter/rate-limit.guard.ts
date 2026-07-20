import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import { RateLimiterService } from "./rate-limiter.service";

@Injectable()
export class RateLimitGuard implements CanActivate{
    constructor(private readonly rateLimiterServiceL:RateLimiterService){}
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const key = request.ip;

        const allowed = this.rateLimiterServiceL.isAllow(key);

        if(!allowed){
            throw new HttpException('Too many requests, please try again later.',HttpStatus.TOO_MANY_REQUESTS);
        }
        return true;
    }

}