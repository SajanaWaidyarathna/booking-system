import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { BookingsService } from './bookings.service';

import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';
import { BookingStatus } from './enums/booking-status.enum';


@Controller('bookings')
export class BookingsController {


constructor(
 private readonly bookingsService:BookingsService
){}



@Post()
create(
 @Body() dto:CreateBookingDto
){

 return this.bookingsService.create(dto);

}


@Get()
findAll(
 @Query('search') search?: string,
 @Query('status') status?: BookingStatus,
){

 return this.bookingsService.findAll({
   search,
   status,
 });

}


@Get(':id')
findOne(
 @Param('id', ParseIntPipe) id:number
){

 return this.bookingsService.findOne(id);

}


@Patch(':id/status')
updateStatus(
 @Param('id', ParseIntPipe) id:number,
 @Body() dto:UpdateBookingStatusDto
){

 return this.bookingsService.updateStatus(id, dto);

}


@Patch(':id/cancel')
cancel(
 @Param('id', ParseIntPipe) id:number
){

 return this.bookingsService.cancel(id);

}


}