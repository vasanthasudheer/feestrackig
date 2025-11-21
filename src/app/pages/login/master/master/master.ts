import { Component,OnInit } from '@angular/core';
import { MasterModel } from '../../../../core/model/masterModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Masterservice } from '../../../../services/master/masterservice';  
import { inject } from '@angular/core'; 
import { IAPIResponseModel } from '../../../../core/model/interface/IAPIResp';  
@Component({
  selector: 'app-master',
  imports: [CommonModule,FormsModule],
  templateUrl: './master.html',
  styleUrl: './master.css',
})
export class Master implements OnInit   {
  newMasterobj:MasterModel= new MasterModel();
  masterForOption:string[]=['PaymentMode','ReferenceBy'];
  mastrservc =inject(Masterservice);
  mastersList:MasterModel[]=[];
ngOnInit():void  
 {
  // this.loadMasters();
}
// loadMasters(){
  
// this.mastrservc.GetAllMasters().subscribe({
// next:(result:IAPIResponseModel)=>{
//  this.mastersList=result.data;
// debugger
// }

// })
// }

}