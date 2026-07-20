import { Injectable } from "@nestjs/common";
import { TokenBucket } from "./rate-limiter.port";

@Injectable()
export class RateLimiterService {
    private buckets = new Map<string, TokenBucket>;

    private readonly capacity = 5;
    private readonly refillRate = 1;

    private getBucket(key: string): TokenBucket {
        if (!this.buckets.has(key)) {
            this.buckets.set(key, new TokenBucket(this.capacity, this.refillRate));
        }
        return this.buckets.get(key)!;
    }

    isAllow(key: string): boolean {
        return this.getBucket(key).tryConsume();
    }
}