import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserMasterDapper {
  userid:string,
  username:string,
  passwd:string,
  status:string,
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private http = inject(HttpClient);
  private apiURL = "https://localhost:5001/api/UserMaster"

  constructor(private httpClient:HttpClient) { }

  getData(): Observable<UserMasterDapper[]>{
    return this.http.get<UserMasterDapper[]>(this.apiURL);
  }

  getUserMasterData(){
    return this.httpClient.get(this.apiURL);
  }

  doInsertData(){

    let data = {
      userId: "U011",
      userName: "Mickey",
      passwd: "123",
      status: "Active"
    };

    return this.httpClient.post(this.apiURL, data);
  }

  doUpdateData(){

    let data = {
      userId: "U011",
      userName: "Mickey Mouse",
      passwd: "123",
      status: "Active"
    };

    return this.httpClient.put(this.apiURL, data);
  }

  doDeleteData(){

    const url = this.apiURL + "/U011";

    console.log(url);

    return this.httpClient.delete(url, { responseType: 'text' });
    
  }

  doAddData(vUserid:string, vUsername:string, vPasswd:string, vStatus:string){

    let data = {
      userId: vUserid,
      userName: vUsername,
      passwd: vPasswd,
      status: vStatus
    };

    return this.httpClient.post(this.apiURL, data);
  }

  doPutData(vUserid:string, vUsername:string, vPasswd:string, vStatus:string){

    let data = {
      userId: vUserid,
      userName: vUsername,
      passwd: vPasswd,
      status: vStatus
    };

    return this.httpClient.put(this.apiURL, data);
  }

  doDelData(vUserid:string,){

    const url = this.apiURL + "/" + vUserid;

    console.log(url);

    return this.httpClient.delete(url, { responseType: 'text' });
    
  }
}
