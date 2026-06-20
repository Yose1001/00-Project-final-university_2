import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CallserviceService } from '../services/callservice.service';
import { DataSharingService } from '../DataSharingService';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private callService: CallserviceService,
    private activated: ActivatedRoute,
    private dataSharingService: DataSharingService
  ) {
    this.dataSharingService.userDetail.subscribe(value => {
      var userDetailSession: any = sessionStorage.getItem("userDetail")
      this.userDetail = JSON.parse(userDetailSession)
    });
  }

  userDetail: any
  roleList: any
  bookingId: any
  userId: any
  link: string;

  ngOnInit() {
    var userDetailSession: any = sessionStorage.getItem("userDetail")
    this.userDetail = JSON.parse(userDetailSession)
    this.getAllRole();
    this.bookingId = this.activated.snapshot.paramMap.get("bookingId");
    if (this.bookingId) {
      this.callService.getByBookingId(this.bookingId).subscribe(res => {
      })
    }
    this.userId = this.userDetail.userId

  }

  bookingForm = this.formBuilder.group({
    bookingName: ['', Validators.required],
    bookingPhone: ['', Validators.required],
    bookingEmail: ['', Validators.required],
    bookingDate: ['', Validators.required],
    userId: ''
  })

  getAllRole() {
    this.callService.getAllRole().subscribe(res => {
      if (res) {
        this.roleList = res;
      }
    })
  }

  nextPage() {
    this.router.navigate(['#']);
  }

  QrCode() {
    this.link = `https://promptpay.io/0653329784/100`
  }

  onSubmit() {
    console.log(this.bookingForm.value);
    console.log(this.userId);
    this.bookingForm.patchValue({
      userId: this.userId
    });

    if (this.bookingForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'บันทึกไม่สำเร็จ!',
        text: 'กรุณากรอกข้อมูลให้ครบทุกช่อง',
        timer: 1000
      });
      return;
    }

    const data = this.bookingForm.value;

    Swal.fire({
      text: "คุณต้องการจองคิวร้านอาหารหรือไม่!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#56C596',
      cancelButtonColor: '#d33',
      confirmButtonText: 'ยืนยัน',
      cancelButtonText: 'ยกเลิก'
    }).then((result) => {
      if (result.isConfirmed) {
        this.callService.saveBooking(data).subscribe(res => {
          if (res.data) {
            Swal.fire({
              icon: 'success',
              title: 'สำเร็จ!',
              html: '<img src="https://promptpay.io/0653329784/100.png" alt="QR Code"><br><br>โปรดแนบหลักฐานการโอนเงินและรอการยืนยัน',
              confirmButtonText: 'ยืนยัน',
            }).then((result) => {
              if (result.isConfirmed) {
                this.router.navigate(['/bookinglist']);
              }
            });
          } else {
            Swal.fire({
              icon: 'warning',
              title: 'บันทึกไม่สำเร็จ!',
              text: 'กรุณากรอกข้อมูลให้ครบทุกช่องหรือมีชื่อผู้ใช้นี้อยู่แล้วโปรดเลือกชื่อใหม่',
              confirmButtonText: 'ตกลง',
            });
          }
        });
      }
    });
  }
}
