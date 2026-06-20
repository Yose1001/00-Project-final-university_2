import { Component, OnInit } from '@angular/core';
import { CallserviceService } from '../services/callservice.service';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-sleepImg',
  templateUrl: './sleepImg.component.html',
  styleUrls: ['./sleepImg.component.css']
})
export class SleepImgComponent implements OnInit {

  productImgList: any;
  bookingData: any
  bookingImages: any;
  imageBlobUrl: any

  imageList : any = []

  constructor(
    private route: ActivatedRoute,
    private CallserviceService: CallserviceService,
    private sanitizer: DomSanitizer,
    private activated: ActivatedRoute,
    
  ) { }

  bookingId : any

  ngOnInit() {

    this.bookingId = this.activated.snapshot.paramMap.get("bookingId");
    console.log("resutl =>" , this.bookingId)
    this.slip();
  }

  slip() {
    this.CallserviceService.getByBookingId(this.bookingId).subscribe(res => {
      this.imageList = []
      if (res.data) {
        this.bookingData = res.data;
        this.CallserviceService.getBookingImgByBookingId(this.bookingId).subscribe((res) => {
          if (res) {
            this.productImgList = res;
            for (let imageUrl of this.productImgList) {
              this.getImage(imageUrl.productImgName);
            }
          }
        });
      }
    });
  }

  getImage(fileNames: any) {
    this.CallserviceService.getBlobThumbnailSleep(fileNames).subscribe((res) => {
      let objectURL = URL.createObjectURL(res);
      this.imageBlobUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
      this.imageList.push({
        key : fileNames,
        value : this.imageBlobUrl
      })
    });
  }
}
