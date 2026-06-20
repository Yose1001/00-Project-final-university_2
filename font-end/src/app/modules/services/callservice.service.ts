import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, concat } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

const API_ENDPOINT = environment.API_ENDPOINT;
const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    accept: '*/*',
  }),
};
const httpOptionsText = {
  headers: new HttpHeaders({ 'Content-Type': 'text/plain; charset=utf-8' }),
};

@Injectable({
  providedIn: 'root',
})

export class CallserviceService {

  constructor(
    private http: HttpClient
  ) { }

  saveRegister(data: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.post<any>(API_ENDPOINT.concat('/register/save'), body, httpOptions)
  }

  authen(userName: any, password: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/login/authen?userName=' + userName + '&password=' + password))
  }

  getAllUser(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/manage/user/getAllUser'));
  }

  deleteUserByUserId(userId: any): Observable<any> {
    return this.http.delete(API_ENDPOINT.concat('/register/delete?userId=' + userId));
  }

  getByUserId(userId: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/register/getById?userId=' + userId))
  }

  updateProfile(data: any, userId: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.put<any>(API_ENDPOINT.concat('/register/update/' + userId), body, httpOptions)
  }

  getAllRole(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/role/getAll'));
  }

  getAllProduct(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/product/getAll'));
  }

  getByProductId(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/product//getById'));
  }

  getProductImgByProductId(productId: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/product/getProductImgByProductId?productId=' + productId))
  }

  getBlobThumbnail(fileName: string): Observable<Blob> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    return this.http.get<Blob>(API_ENDPOINT.concat('/product/getImageByte?fileName=' + fileName)
      , { headers: headers, responseType: 'blob' as 'json' });
  }

  getProductTypeAll(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/product/getProductTypeAll'));
  }

  deleteProduct(productId: any): Observable<any> {
    return this.http.delete(API_ENDPOINT.concat('/product/delete?productId=' + productId));
  }

  saveProduct(data: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.post<any>(API_ENDPOINT.concat('/product/save'), body, httpOptions)
  }

  removeImgByProductId(productId: any): Observable<any> {
    return this.http.delete(API_ENDPOINT.concat('/product/removeImgByProductId?productId=' + productId));
  }

  saveImage(formData: FormData, productId: any): Observable<any> {
    return this.http.post<any>(API_ENDPOINT.concat('/product/saveImage/' + productId), formData)
  }

  getProductByProductId(productId: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/product/getById?productId=' + productId))
  }

  updateProduct(data: any, productId: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.put<any>(API_ENDPOINT.concat('/product/update/' + productId), body, httpOptions)
  }

  deleteImage(fileName: any): Observable<any> {
    return this.http.delete(API_ENDPOINT.concat('/product/deleteImgByFileName?fileName=' + fileName));
  }

  getImageByte(fileName: string): Observable<Blob> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    return this.http.get<Blob>(API_ENDPOINT.concat('/product/getImageByte?fileName=' + fileName)
      , { headers: headers, responseType: 'blob' as 'json' });
  }

  getProductsByProductTypeId(productTypeId: number): Observable<any> {
    return this.http.get(API_ENDPOINT.concat(`/product/getProductsByProductTypeId?productTypeId=${productTypeId}`));
  }

  getAllBooking(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/booking/getAllBooking'));
  }

  getByBookingId(bookingId: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/booking/getByBookingId?bookingId=' + bookingId))
  }

  saveBooking(data: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.post<any>(API_ENDPOINT.concat('/booking/save'), body, httpOptions)
  }

  saveSleep(file: File, bookingId: number): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('file', file, file.name);
    return this.http.post<any>(`${API_ENDPOINT}/booking/saveImage/${bookingId}`, formData);
  }

  getBookingImgByBookingId(bookingId: any): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/booking/getBookingImgByBookingId/' + bookingId));
  }
  
  getBlobThumbnailSleep(fileName: string): Observable<Blob> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
    return this.http.get<Blob>(`${API_ENDPOINT}/booking/getImageByteSleep?fileName=${fileName}`, {
      headers: headers,
      responseType: 'blob' as 'json'
    });
  }

  getAllBookingImgs(): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/booking/getAllBookingImgs'));
  }

  updateBooking(data: any, id: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.put<any>(API_ENDPOINT.concat('/booking/update/' + id), body, httpOptions)
  }

  deleteBooking(id: any): Observable<any> {
    return this.http.delete(API_ENDPOINT.concat('/booking/delete?id=' + id));
  }

  getBookingByUserId(userId: number): Observable<any> {
    return this.http.get(API_ENDPOINT.concat('/booking/getBookingByUserId?userId=' + userId));
  }

  saveAddress(data: any): Observable<any> {
    const body = JSON.stringify(data);
    return this.http.post<any>(API_ENDPOINT.concat('/address/save'), body, httpOptions);
  }
}
