import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() body: CreateTaskDto) {
    return this.tasksService.create(body.title, body.description);
  }

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  /* @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  } */

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: { title?: string; description?: string; isCompleted?: boolean }) {
    return this.tasksService.update(+id, body.title, body.description, body.isCompleted);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
