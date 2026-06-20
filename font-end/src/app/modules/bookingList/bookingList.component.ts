import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CallserviceService } from '../services/callservice.service';
import { DataSharingService } from '../DataSharingService';
import { FormBuilder } from '@angular/forms';


@Component({
  selector: 'app-bookingList',
  templateUrl: './bookingList.component.html',
  styleUrls: ['./bookingList.component.css']
})
export class BookingListComponent implements OnInit {


  constructor(
    private callService: CallserviceService,
    private router: Router,
    private formBuilder: FormBuilder,
    private activated: ActivatedRoute,
    private dataSharingService: DataSharingService
  ) {
    this.dataSharingService.userDetail.subscribe(value => {
      var userDetailSession: any = sessionStorage.getItem("userDetail")
      this.userDetail = JSON.parse(userDetailSession)
    });
  }

  bookingList: any
  userDetail: any
  userId: any
  isSubmit: boolean = false;
  selectedFiles: any = []
  bookingId: any = 1;

  productForm = this.formBuilder.group({
    files: [],
    productId: ''
  })

  ngOnInit() {
    this.userId = this.userDetail.userId;
    console.log('ID:', this.userId);
    this.getBookingByUserId(this.userId);
  }

  getBookingByUserId(userId: any): void {
    this.callService.getBookingByUserId(userId).subscribe(
      (res) => {
        if (res.data) {
          this.bookingList = res.data;
          console.log('Booking List:', this.bookingList);
        }
      },
    );
  }

  onSleep(bookingId: any) {
    console.log('bookingId:', bookingId);
    this.router.navigate(['/sleep/' + bookingId]);
  }

  onSleepImg(bookingId: any) {
    console.log(bookingId);
    this.router.navigate(['/sleepimg/' + bookingId]);
  
  }

  onUpdateBooking(bookingId: any) {
    console.log('bookingId:', bookingId);
    this.router.navigate(['/bookingedit/' + bookingId]);
  }

  // onDeleteBooking(id: any) {
  //   if (id) {
  //     Swal.fire({
  //       title: 'ต้องการลบสมัครสมาชิกหรือไม่?',
  //       text: "ต้องการลบสมัครสมาชิกหรือไม่!",
  //       icon: 'warning',
  //       showCancelButton: true,
  //       confirmButtonColor: '#56C596',
  //       cancelButtonColor: '#d33',
  //       confirmButtonText: 'ลบ',
  //       cancelButtonText: 'ยกเลิก'
  //     }).then((result) => {
  //       if (result.isConfirmed) {
  //         this.callService.deleteBooking(id).subscribe(res => {
  //           if (res.data) {
  //             Swal.fire({
  //               title: 'ลบสำเร็จ!',
  //               text: 'การลบสมาชิกสำเร็จ',
  //               icon: 'success',
  //               confirmButtonColor: '#56C596',
  //               confirmButtonText: 'ตกลง'
  //             }).then(() => {
  //               window.location.reload();
  //             });
  //           }
  //         });
  //       }
  //     });
  //   }
  // }

}
