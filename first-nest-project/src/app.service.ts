import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Get request!';
  }

  postHello(name : string): string {
    return 'Post request!'+name;
  }
}
