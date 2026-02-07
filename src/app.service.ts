import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! im hemanth leanring something new';
  }

  getAmount(){
    return 1000;
  }
}
