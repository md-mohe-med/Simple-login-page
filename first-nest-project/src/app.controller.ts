import { Controller, Get, Post, Query,Param, Body, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("/Hello")
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("/Post")
  PostHello(@Query()query: string ): string {
    return query;
    return this.appService.postHello(query);
  }

  @Post("/Hello/:id/:hello/:name")
  PostHelloId(@Param('name')params :string): string {
    return params;
  }

  @Post("/body")
  PostBody(@Body()body ,@Req() req ,@Res() res) {
    res.send(req.body);
  }
}


