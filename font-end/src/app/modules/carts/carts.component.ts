import { Component, OnInit } from '@angular/core';
import { CallserviceService } from '../services/callservice.service';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-carts',
  templateUrl: './carts.component.html',
  styleUrls: ['./carts.component.css']
})
export class CartsComponent implements OnInit {

  imageBlobUrl: any;
  imageBlobUrls: any = [];
  setCart: any = [];
  productList: any;
  productTypeList: any = [];
  productImgList: any;
  cartData: any;
  cartDataList: any;
  setCartList: any;
  totalPrice: number = 0;
  link = ''
  constructor(
    private callService: CallserviceService,
    private sanitizer: DomSanitizer,
  ) { }

  ngOnInit() {
    this.onCart();
  }

  onCart() {
    if (typeof window !== 'undefined') {
      let cart = sessionStorage.getItem('carts') as any;
      let cartData = JSON.parse(cart);
      this.setCart = cartData || [];
      for (let product of this.setCart) {
        product.imgList = [];
        product.setCartType = this.setCart.filter((x: any) => x.setCartTypeId === product.setCartTypeId);
        this.callService.getProductImgByProductId(product.productId).subscribe((res) => {
          if (res.data) {
            this.productImgList = res.data;
            for (let productImg of this.productImgList) {
              this.getImage(productImg.productImgName, product.imgList);
            }
          } else {
            window.location.reload();
          }
        });
      }
      this.calculateTotalPrice();
      console.log(cartData);
    }
  }

  getImage(fileNames: any, imgList: any) {
    this.callService.getBlobThumbnail(fileNames).subscribe((res) => {
      let objectURL = URL.createObjectURL(res);
      this.imageBlobUrl = this.sanitizer.bypassSecurityTrustUrl(objectURL);
      imgList.push(this.imageBlobUrl);
    });
  }

  removeItem(index: number) {
    if (this.setCart[index].quantity > 1) {
      this.setCart[index].quantity--;
    } else {
      const removedItem = this.setCart.splice(index, 1)[0];
      let cartData = JSON.parse(sessionStorage.getItem('carts') || '[]');
      let found = false;
      const updatedCartData = cartData.filter((item: any) => {
        if (item.productId === removedItem.productId && !found) {
          found = true;
          return false;
        }
        return true;
      });
      sessionStorage.setItem('carts', JSON.stringify(updatedCartData));
    }
    this.calculateTotalPrice();
  }

  calculateTotalPrice() {
    this.totalPrice = this.setCart.reduce((sum: any, item: { price: any; }) => sum + item.price, 0);
    this.link = `https://promptpay.io/0653329784/${this.totalPrice}.png`
  }

}