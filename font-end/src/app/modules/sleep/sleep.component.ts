import { Component, OnInit } from '@angular/core';
import { CallserviceService } from '../services/callservice.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sleep',
  templateUrl: './sleep.component.html',
  styleUrls: ['./sleep.component.css']
})

export class SleepComponent implements OnInit {

  productTypeList: any;
  selectedFiles: File[] = [];
  isSubmit: boolean = false;
  userDetail: any;
  bookingId: any;
  title: any;

  productForm: FormGroup;

  constructor(
    private callService: CallserviceService,
    private formBuilder: FormBuilder,
    private router: Router,
    private activated: ActivatedRoute,
  ) {
    this.productForm = this.formBuilder.group({
      bookingId: '',
      files: []
    });
  }

  ngOnInit() {
    this.activated.params.subscribe(params => {
      console.log('Params:', params); // log ข้อมูลพารามิเตอร์ทั้งหมด
      this.bookingId = params['bookingId'];
      console.log('Booking ID:', this.bookingId); // log ค่า bookingId
      this.productForm.patchValue({ bookingId: this.bookingId });
      console.log('Updated Product Form:', this.productForm.value); // log ข้อมูลฟอร์มหลังจากอัปเดต
    });
    this.getProductTypeAll();
  }

  getProductTypeAll() {
    this.callService.getProductTypeAll().subscribe((res) => {
      if (res.data) {
        this.productTypeList = res.data;
      }
    });
  }

  onSubmit() {
    if (!this.productForm.valid || this.selectedFiles.length === 0) {
      Swal.fire('Error', 'Please select a file and ensure the form is valid.', 'error');
      return;
    }

    const file = this.selectedFiles[0]; 
    const bookingId = this.productForm.get('bookingId')?.value;

    if (!file || !bookingId) {
      Swal.fire('Error', 'File or booking ID is missing.', 'error');
      return;
    }
    const formData = new FormData();
    formData.append('file', file, file.name);
    this.callService.saveSleep(file, bookingId).subscribe(
      response => {
        console.log("res", response)
        if (response.data && response.status === 'SUCCESS') {
          Swal.fire('Success');
        } else {
          Swal.fire('Error', 'Failed to upload file.', 'error');
        }
      },
      error => {
        Swal.fire('Error', 'An error occurred during file upload.', 'error');
      }
    );
  }

  onFileChanged(event: any) {
    this.selectedFiles = event.target.files; 
  }

  onKeyPrice(event: any) {
    console.log("event=>", event.target.result);
    return parseFloat(event.target.result).toFixed(2);
  }

  validator() {
    return this.productForm.valid;
  }

  setSubmit() {
    this.isSubmit = false;
  }
}