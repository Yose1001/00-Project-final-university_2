import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CallserviceService } from '../services/callservice.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
  styleUrls: ['./testimonial.component.css']
})
export class TestimonialComponent implements OnInit {

  constructor(
    private callService: CallserviceService,
    private router: Router

  ) { }

  bookingList: any

  ngOnInit() {
    this.callService.getAllBooking().subscribe(res => {
      if (res.data) {
        this.bookingList = res.data
        console.log('Booking List:', this.bookingList);
      }
    })
  }

  onUpdateBooking(bookingId: any) {
    // console.log('Booking ID:', bookingId);
    this.router.navigate(['/bookingedit/' + bookingId]);
  }

  onDeleteBooking(id: any) {
    if (id) {
      Swal.fire({
        title: 'ต้องการลบสมัครสมาชิกหรือไม่?',
        text: "ต้องการลบสมัครสมาชิกหรือไม่!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#56C596',
        cancelButtonColor: '#d33',
        confirmButtonText: 'ลบ',
        cancelButtonText: 'ยกเลิก'
      }).then((result) => {
        if (result.isConfirmed) {
          this.callService.deleteBooking(id).subscribe(res => {
            if (res.data) {
              Swal.fire({
                title: 'ลบสำเร็จ!',
                text: 'การลบสมาชิกสำเร็จ',
                icon: 'success',
                confirmButtonColor: '#56C596',
                confirmButtonText: 'ตกลง'
              }).then(() => {
                window.location.reload();
              });
            }
          });
        }
      });
    }
  }
  onSleep(bookingId: any) {
    console.log('bookingId:', bookingId);
    this.router.navigate(['/sleep/' + bookingId]);
  }

  onSleepImg(bookingId: any) {
    console.log(bookingId);
    this.router.navigate(['/sleepimg/' + bookingId]);
  
  }
}