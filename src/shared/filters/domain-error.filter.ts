import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { DomainError } from 'src/modules/user/domain/errors/domain.error';

interface ErrorMapping {
  status: number;
  errorCode?: string;
}

const ERROR_MAP: Record<string, ErrorMapping> = {
  'USER.INVALID_ID': { status: HttpStatus.BAD_REQUEST },
  'USER.INVALID_NAME': { status: HttpStatus.BAD_REQUEST },
  'USER.INVALID_EMAIL': { status: HttpStatus.BAD_REQUEST },
  'USER.INVALID_STATUS': { status: HttpStatus.BAD_REQUEST },
  'USER.ALREADY_EXISTS': { status: HttpStatus.CONFLICT, errorCode: 'ER001' },
  'USER.ALREADY_INACTIVE': { status: HttpStatus.CONFLICT },
  'USER.NOT_FOUND': { status: HttpStatus.NOT_FOUND },
};

@Catch(DomainError)
export class DomainErrorFilter implements ExceptionFilter<DomainError> {
  catch(exception: DomainError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>()
    const response = ctx.getResponse<Response>();
    const mapping = ERROR_MAP[exception.code];
    const status = mapping?.status ?? HttpStatus.BAD_REQUEST;

    response.status(status).json({
      statusCode: status,
      code: exception.code,
      errorCode: mapping?.errorCode,
      message: exception.message,
      timestamp: new Date().toISOString(),
      path: request.url
    });
  }
}
