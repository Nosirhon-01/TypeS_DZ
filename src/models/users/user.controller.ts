import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { UserService } from './user.sevice';
import { CreateUserDto } from './dto/user.create.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // GET /users/single/1/10?name=Ali&search=test
  @Get('single/:id/:userId')
  @HttpCode(200)
  getSingleUser(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) userId: number,
    @Query('name') name?: string,
    @Query('search') search?: string,
  ) {
    console.log(id, userId, name, search);
    return this.userService.getAllUsers();
  }


  @Get('all')
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Post()
  createUser(@Body() payload: CreateUserDto) {
    return {
      message: 'User created',
      payload,
    };
  }
}
