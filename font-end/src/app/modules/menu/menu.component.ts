import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CallserviceService } from '../services/callservice.service';
import { DomSanitizer } from '@angular/platform-browser';
import Swal from 'sweetalert2';
import { DataSharingService } from '../DataSharingService';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  constructor(
    private callService: CallserviceService,
    private sanitizer: DomSanitizer,
    private router: Router,
    private dataSharingService: DataSharingService
  ) {
    this.dataSharingService.userDetail.subscribe(value => {
      var userDetailSession: any = sessionStorage.getItem("userDetail")
      this.userDetail = JSON.parse(userDetailSession)
    });
  }

  imageBlobUrl: any
  imageBlobUrls: any = []
  productImgList: any
  productList: any
  productTypeList: any = []
  productId: any;
  userDetail: any
  item: any[] = [];
  products: any[] = [];
  carts: any[] = [];

  ngOnInit() {
    var userDetailSession: any = sessionStorage.getItem("userDetail")
    this.userDetail = JSON.parse(userDetailSession)
    this.getProductTypeAll();
    this.callService.getAllProduct().subscribe(res => {
      if (res.data) {
        this.productList = res.data
        for (let product of this.productList) {
          product.imgList = []
          product.productType = this.productTypeList.filter((x: any) => x.productTypeId == product.productTypeId);
          this.callService.getProductImgByProductId(product.productId).subscribe((res) => {
            if (res.data) {
              this.productImgList = res.data
              for (let productImg of this.productImgList) {
                this.getImage(productImg.productImgName, product.imgList);
              }
            } else {
              window.location.reload()
            }
          });
        }
      }
    })
  }

  onAddToCart(product: any) {
    if (typeof window !== 'undefined') {
      let cart = sessionStorage.getItem('carts');
      if (cart) {
        this.item = JSON.parse(cart);
      } else {
        this.item = [];
      }
      this.item.push(product);
      sessionStorage.setItem('carts', JSON.stringify(this.item));
      Swal.fire({
        icon: 'success',
        title: 'สำเร็จ!',
        text: 'เพิ่มสินค้าในตะกร้าสำเร็จ',
        showConfirmButton: false,
        timer: 1500
      });
    }
  }

  getImage(fileNames: any, imgList: any) {
    this.callService.getBlobThumbnail(fileNames).subscribe((res) => {
      let objectURL = URL.createObjectURL(res);
      this.imageBlobUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
      imgList.push(this.imageBlobUrl)
    });
  }

  getProductTypeAll() {
    this.callService.getProductTypeAll().subscribe((res) => {
      if (res.data) {
        this.productTypeList = res.data
      }
    });
  }

  onDeleteProduct(productId: any) {
    if (productId) {
      Swal.fire({
        title: 'คุณแน่ใจหรือไม่?',
        text: "คุณจะไม่สามารถย้อนกลับได้!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'ตกลง',
        cancelButtonText: 'ยกเลิก'
      }).then((result) => {
        if (result.isConfirmed) {
          this.callService.deleteProduct(productId).subscribe(res => {
            if (res.data) {
              Swal.fire(
                'ลบแล้ว!',
                'สินค้าของคุณถูกลบแล้ว.',
                'success'
              ).then(() => {
                window.location.reload();
              });
            }
          });
        }
      });
    }
  }

  onDetail(productId: any) {
    this.router.navigate(['/productdetail', productId]);
    console.log('productId:', productId);
  }

  onUpdateProduct(productId: any) {
    this.router.navigate(['/product/' + productId]);
  }

  nextPage() {
    this.router.navigate(['/booking']);
  }

  add() {
    this.router.navigate(['/product']);
  }

  getProductsByProductTypeId(productTypeId: number): void {
    this.callService.getProductsByProductTypeId(productTypeId).subscribe(
      (res) => {
        if (res.data) {
          this.productList = res.data;
          for (let product of this.productList) {
            product.imgList = []
            product.productType = this.productTypeList.filter((x: any) => x.productTypeId == product.productTypeId);
            console.log("id" , product)
            this.callService.getProductImgByProductId(product.productId).subscribe((res) => {
              if (res.data) {
                this.productImgList = res.data
                console.log(this.productImgList)
                for (let productImg of this.productImgList) {
                  this.getImage(productImg.productImgName, product.imgList);
                }
              } else {
                window.location.reload()
              }
            });
          }
        }
      },
    );
  }
}

