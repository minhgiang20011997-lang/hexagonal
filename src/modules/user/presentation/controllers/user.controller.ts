import { Body, Controller, Inject, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { CreateUserResponseDto } from '../../application/dtos/create-user.dto';
import { CREATE_USER_USE_CASE } from '../../domain/ports/in/create-user.use-case';
import type { CreateUserUseCase } from '../../domain/ports/in/create-user.use-case';
import { CreateUserRequest } from '../dto/create-user.request';
import { RateLimitGuard } from 'src/shared/rate-limiter/rate-limit.guard';
import { ResponseTransformInterceptor } from 'src/shared/interceptors/response-transform.interceptor';

@Controller({
    path: "user",
    version: "1"
})
@UseInterceptors(ResponseTransformInterceptor)
export class UserController {
    constructor(
        @Inject(CREATE_USER_USE_CASE)
        private readonly createUserUseCase: CreateUserUseCase,
    ) { }

    @Post()
    @UseGuards(RateLimitGuard)
    async createUser(
        @Body() body: CreateUserRequest,
    ): Promise<CreateUserResponseDto> {
        const user = await this.createUserUseCase.execute({
            name: body.name,
            email: body.email,
        });

        return CreateUserResponseDto.fromDomain(user);
    }
}
