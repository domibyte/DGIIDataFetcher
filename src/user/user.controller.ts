import { Controller, Post, Body, Version, } from "@nestjs/common";
import { UsersService } from "./user.service";
import { ApiTags } from "@nestjs/swagger";

@ApiTags('Users')
@Controller('users')
export class UsersController{  
  constructor(private readonly usersService: UsersService){}

  @Post('register')
  @Version('1')
  async register (
    @Body('email') email: string,
    @Body('name') name: string,
    @Body('password') password: string
  ){
    return this.usersService.register(email, name, password);
  }

  @Post('login')
  @Version('1')
  async login(
    @Body('email') email: string,
    @Body('password') password: string
  ){
    return this.usersService.login(email, password);
  }
}