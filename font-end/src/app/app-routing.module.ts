import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home.component';
import { FullwidthComponent } from './layouts/fullwidth/fullwidth.component';
import { RegisterComponent } from './modules/register/register.component';
import { LoginComponent } from './modules/login/login.component';
import { AboutComponent } from './modules/about/about.component';
import { MenuComponent } from './modules/menu/menu.component';
import { ManageUserComponent } from './modules/manageUser/manageUser.component';
import { ProfileComponent } from './modules/profile/profile.component';
import { ProductComponent } from './modules/product/product.component';
import { UpdateProductComponent } from './modules/updateProduct/updateProduct.component';
import { BookingComponent } from './modules/booking/booking.component';
import { TestimonialComponent } from './modules/testimonial/testimonial.component';
import { BookingEditComponent } from './modules/bookingEdit/bookingEdit.component';
import { BookingListComponent } from './modules/bookingList/bookingList.component';
import { ReportComponent } from './modules/report/report.component';
import { CartsComponent } from './modules/carts/carts.component';
import { SleepComponent } from './modules/sleep/sleep.component';
import { SleepImgComponent } from './modules/sleepImg/sleepImg.component';
import { ProductdetailComponent } from './modules/productdetail/productdetail.component';

const routes: Routes = [
  {
    path: '',
    component: FullwidthComponent,
    children: [{
      path: 'home',
      component: HomeComponent
    },{
      path: 'register',
      component: RegisterComponent
    },{
      path: 'login',
      component: LoginComponent
    },{
      path: 'about',
      component: AboutComponent
    },{
      path: 'menu',
      component: MenuComponent
    },{
      path: 'manage-user',
      component: ManageUserComponent
    },{
      path: 'profile/:userId',
      component: ProfileComponent
    },{
      path: 'product',
      component: ProductComponent
    },{
      path: 'product/:productId',
      component: UpdateProductComponent
    },{
      path: 'booking',
      component: BookingComponent
    },{
      path: 'testimonial',
      component: TestimonialComponent
    },{
      path: 'bookingedit/:bookingId',
      component: BookingEditComponent
    },{
      path: 'bookinglist',
      component: BookingListComponent
    },{
      path: 'report',
      component: ReportComponent
    },{
      path: 'carts',
      component: CartsComponent
    },{
      path: 'sleep/:bookingId',
      component: SleepComponent
    },{
      path: 'sleepimg',
      component: SleepImgComponent
    },{
      path: 'sleepimg/:bookingId',
      component: SleepImgComponent
    },{
      path: 'productdetail/:bookingId',
      component: ProductdetailComponent
    }]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
