import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullwidthComponent } from './fullwidth.component';
import { RouterModule } from '@angular/router';
import { FlexLayoutModule } from '@angular/flex-layout';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { HomeComponent } from 'src/app/modules/home/home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPermissionsModule } from 'ngx-permissions';
import { NgxLoadingModule } from 'ngx-loading';
import { RegisterComponent } from 'src/app/modules/register/register.component';
import { LoginComponent } from 'src/app/modules/login/login.component';
import { AboutComponent } from 'src/app/modules/about/about.component';
import { MenuComponent } from 'src/app/modules/menu/menu.component';
import { ManageUserComponent } from 'src/app/modules/manageUser/manageUser.component';
import { ProfileComponent } from 'src/app/modules/profile/profile.component';
import { ProductComponent } from 'src/app/modules/product/product.component';
import { UpdateProductComponent } from 'src/app/modules/updateProduct/updateProduct.component';
import { BookingComponent } from 'src/app/modules/booking/booking.component';
import { TestimonialComponent } from 'src/app/modules/testimonial/testimonial.component';
import { BookingEditComponent } from 'src/app/modules/bookingEdit/bookingEdit.component';
import { BookingListComponent } from 'src/app/modules/bookingList/bookingList.component';
import { ReportComponent } from 'src/app/modules/report/report.component';
import { CartsComponent } from 'src/app/modules/carts/carts.component';
import { SleepComponent } from 'src/app/modules/sleep/sleep.component';
import { SleepImgComponent } from 'src/app/modules/sleepImg/sleepImg.component';
import { ProductdetailComponent } from 'src/app/modules/productdetail/productdetail.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    FlexLayoutModule,
    SharedModule,
    FormsModule,
    NgxPermissionsModule.forRoot(),
    ReactiveFormsModule,
    NgxLoadingModule.forRoot({}),
  ],
  declarations: [
    FullwidthComponent,
    HomeComponent,
    RegisterComponent,
    LoginComponent,
    AboutComponent,
    MenuComponent,
    ManageUserComponent,
    ProfileComponent,
    ProductComponent,
    UpdateProductComponent,
    BookingComponent,
    TestimonialComponent,
    BookingEditComponent,
    BookingListComponent,
    ReportComponent,
    CartsComponent,
    SleepComponent,
    SleepImgComponent,
    ProductdetailComponent
  ]
})
export class FullwidthModule { }
