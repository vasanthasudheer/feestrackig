import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { loginmodel } from '../../core/model/login';
import { MasterModel } from '../../core/model/masterModel';
import { Observable } from 'rxjs';
import { IAPIResponseModel } from '../../core/model/interface/IAPIResp';
@Injectable({
  providedIn: 'root',
})
export class Masterservice {
  constructor(private http:HttpClient) {}
  
  login(obj:loginmodel){
    return this.http.post('https://feestracking.freeprojectapi.com/api/User/login',obj);
  }
  private apiUrl='https://feestracking.freeprojectapi.com/api/Master/get-all-masters';

// getallmaster() Observable<IMaster[]> {
//   return this.http.get<IMaster[]>(`${this.baseUrl}`);
// }
GetAllMasters(): Observable<IAPIResponseModel[]> {
    return this.http.get<IAPIResponseModel[]>(`${this.apiUrl}`);
  }
CreateMaster(add:MasterModel):Observable<IAPIResponseModel[]>{
  return this.http.post<IAPIResponseModel[]>('https://feestracking.freeprojectapi.com/api/Master/create-master',add); 
}
UpdateMaster(editew:MasterModel):Observable<IAPIResponseModel[]>{
  return this.http.put<IAPIResponseModel[]>('https://feestracking.freeprojectapi.com/api/Master/update-master',editew); 
}
Deletemaster(id:MasterModel):Observable<IAPIResponseModel[]>{
  return this.http.delete<IAPIResponseModel[]>('https://feestracking.freeprojectapi.com/api/Master/delete-master?id='+id); 
}                   
}
  