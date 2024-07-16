import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import * as jwt from 'jsonwebtoken'

@Injectable()
export class HeaderGuard implements CanActivate {
  constructor(){}

  async canActivate(context: ExecutionContext) {
    const request = await context.switchToHttp().getRequest();
    const apiKey = request.headers['api-key'];

    if (!apiKey) {
      throw new HttpException('not allowed to access the system', 405);
    }

    if(apiKey != 'client01-pb3TVYisCGurD08ks3YW'){
      throw new HttpException('Invalid Key', HttpStatus.FORBIDDEN);
    }
    
    if(request.headers.authorization){
      request.headers['users-data'] = await this.validateAuth(request.headers.authorization)
    }
 
    return true

  }

  private async validateAuth(token: string){
    try {
      return jwt.verify(token, process.env.JWT_TOKEN);
    } catch (error) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
  }

}
