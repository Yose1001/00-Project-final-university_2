import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { CallserviceService } from '../services/callservice.service';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-productdetail',
  templateUrl: './productdetail.component.html',
  styleUrls: ['./productdetail.component.css']
})
export class ProductdetailComponent implements OnInit {

  productList: any;
  product: any;
  productTypeList: any = [];
  productImgList: any;
  imageBlobUrl: any;
  imageBlobUrls: any = [];

  addressForm = this.formBuilder.group({
    addressNumber: '',
    addressNumberId: '',
    addressMubarn: '',
    addressTumbon: '',
    addressUmpher: '',
    addressJungvad: '',
    addressPo: '',
    productId: ''
  });

  constructor(
    private route: ActivatedRoute,
    private callService: CallserviceService,
    private sanitizer: DomSanitizer,
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('productId');
    if (productId) {
      this.addressForm.patchValue({ productId: productId }); 
      
      this.callService.getProductByProductId(productId).subscribe(res => {
        if (res.data) {
          this.product = res.data;
          console.log('Product details:', this.product);
          this.product.imgList = [];
          this.product.productType = this.productTypeList.filter(
              (x: any) => x.productTypeId == this.product.productTypeId
            );
            this.callService
              .getProductImgByProductId(this.product.productId)
              .subscribe((res) => {
                console.log("res" , res)
                if (res.data) {
                  
                  this.productImgList = res.data;
                  for (let productImg of this.productImgList) {
                    this.getImage(productImg.productImgName, this.product.imgList);
                  }
                }
              });
        }
      });
    }
  }

  getImage(fileNames: any, imgList: any) {
    this.callService.getBlobThumbnail(fileNames).subscribe((res) => {
      let objectURL = URL.createObjectURL(res);
      this.imageBlobUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
      imgList.push(this.imageBlobUrl);
    });
  }

  onSubmit() {
    if (this.addressForm.valid) {
      console.log(this.addressForm.value);
      this.callService.saveAddress(this.addressForm.value).subscribe(
        (response) => {
          Swal.fire('Success', 'Address saved successfully!', 'success');
          this.addressForm.reset();
        },
        (error) => {
          Swal.fire('Error', 'Failed to save address!', 'error');
          console.error('Error saving address:', error);
        }
      );
    } else {
      Swal.fire('Error', 'Please fill out all required fields!', 'error');
    }
  }
}
