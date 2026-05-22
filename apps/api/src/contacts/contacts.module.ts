import { Module } from '@nestjs/common';
import { ContactsController } from './contacts.controller';
import { ContactsService } from './contacts.service';
import { ListsController } from './lists.controller';
import { ListsService } from './lists.service';

@Module({
  controllers: [ContactsController, ListsController],
  providers: [ContactsService, ListsService],
  exports: [ContactsService, ListsService],
})
export class ContactsModule {}
