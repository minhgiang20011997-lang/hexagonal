/**
 * 
 */
export class TokenBucket {
    private availableTokens: number;
    private lastRefillTimestamp: number;

    constructor(private readonly capacity: number,// so luong token toi
        private readonly refillRate: number// so token nap them moi giay
    ) {
        this.availableTokens = this.capacity,
            this.lastRefillTimestamp = Date.now()
    }

    tryConsume(token = 1): boolean {
        this.refill();
        if (this.availableTokens >= token) {
            this.availableTokens -= token;
            return true;
        }
        return false;
    }

    private refill(): void {
        // thoi gian hien tai
        const now = Date.now()
        const secondsElapsed = (now - this.lastRefillTimestamp) / 1000; // thoi gian da troi qua
        const tokenToAdd = secondsElapsed * this.refillRate;
        if (tokenToAdd > 0) {
            this.availableTokens = Math.min(this.capacity, this.availableTokens + tokenToAdd);
            this.lastRefillTimestamp = now;
        }
    }
}