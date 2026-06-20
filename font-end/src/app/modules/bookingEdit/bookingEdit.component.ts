import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { CallserviceService } from '../services/callservice.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DataSharingService } from '../DataSharingService';

@Component({
  selector: 'app-bookingEdit',
  templateUrl: './bookingEdit.component.html',
  styleUrls: ['./bookingEdit.component.css']
})
export class BookingEditComponent implements OnInit {

  constructor(
    private formBuilder: FormBuilder,
    private callService: CallserviceService,
    private router: Router,
    private activated: ActivatedRoute,
    private dataSharingService: DataSharingService
  ) {
    this.dataSharingService.userDetail.subscribe( value => {
      var userDetailSession : any = sessionStorage.getItem("userDetail")
      this.userDetail = JSON.parse(userDetailSession)
  });
  }

  userDetail : any
  booking: any
  roleList: any
  bookingId: any
  title: any

  updateForm = this.formBuilder.group({
    id:'',
    userId:'',
    bookingStatus:'',
    bookingName: '',
    bookingPhone: '',
    bookingEmail: '',
    bookingDate: '',
    bookingTime:'',
  })

  ngOnInit() {
    var userDetailSession : any = sessionStorage.getItem("userDetail")
    this.userDetail = JSON.parse(userDetailSession)
    this.getAllRole();
    this.bookingId = this.activated.snapshot.paramMap.get("bookingId");
    // console.log('Booking ID:', this.bookingId);
    if (this.bookingId) {
      this.callService.getByBookingId(this.bookingId).subscribe(res => {
        if (res.data) {
          this.title = "ConFirm BooKing"
          this.setDataForm(res.data)
        }
      })
    }
  }

  setDataForm(data: any) {
    this.updateForm.patchValue({
      id: data.id,
      userId: data.userId,
      bookingStatus: data.bookingStatus,
      bookingName: data.bookingName,
      bookingPhone: data.bookingPhone,
      bookingEmail: data.bookingEmail,
      bookingDate: data.bookingDate,
      bookingTime: data.bookingTime
    })
  }

  getAllRole() {
    this.callService.getAllRole().subscribe(res => {
      if (res) {
        this.roleList = res;
      }
    })
  }

  onSubmit() {
    const data = this.updateForm.value;
    console.log(data);
    this.callService.updateBooking(data, this.bookingId).subscribe(res => {
      if (res.data) {
        Swal.fire({
          icon: 'success',
          title: 'สำเร็จ!',
          text: 'บันทึกข้อมูลสำเร็จ',
          confirmButtonText: 'ตกลง',
        });
        this.router.navigate(['/bookinglist']);
        // testimonial
      } else {
        Swal.fire({
          icon: 'warning',
          title: 'บันทึกไม่สำเร็จ!',
          text: 'กรุณาตรวจสอบข้อมูล',
          confirmButtonText: 'ตกลง',
        });
      }
    });
  }
}