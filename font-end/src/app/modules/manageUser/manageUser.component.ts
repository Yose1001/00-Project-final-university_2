import { Component, OnInit } from '@angular/core';
import { CallserviceService } from '../services/callservice.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manageUser',
  templateUrl: './manageUser.component.html',
  styleUrls: ['./manageUser.component.css']
})
export class ManageUserComponent implements OnInit {

  constructor(
    private callService : CallserviceService,
    private router : Router
    
  ) { }

  userList : any

  ngOnInit() {
    this.callService.getAllUser().subscribe(res=>{
      if(res.data){
        this.userList = res.data
      }
    })
  }

  onUpdateUser(userId : any){
    if(userId){
      this.router.navigate(['/profile/'+ userId]);
    }
  }

  onDeleteUser(userId: any) {
    if (userId) {
      Swal.fire({
        title: 'ต้องการลบสมัครสมาชิกหรือไม่?',
        text: "ต้องการลบสมัครสมาชิกหรือไม่!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#56C596',
        cancelButtonColor: '#d33',
        confirmButtonText: 'ลบ',
        cancelButtonText: 'ยกเลิก'
      }).then((result) => {
        if (result.isConfirmed) {
          this.callService.deleteUserByUserId(userId).subscribe(res => {
            if (res.data) {
              Swal.fire({
                title: 'ลบสำเร็จ!',
                text: 'การลบสมาชิกสำเร็จ',
                icon: 'success',
                confirmButtonColor: '#56C596',
                confirmButtonText: 'ตกลง'
              }).then(() => {
                window.location.reload();
              });
            }
          });
        }
      });
    }
  }
  
}
