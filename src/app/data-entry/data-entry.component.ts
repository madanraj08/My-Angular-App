import { Component } from '@angular/core';
import { DataService } from '../services/data.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-entry',
  imports: [CommonModule,FormsModule],
  templateUrl: './data-entry.component.html',
  styleUrl: './data-entry.component.css'
})
export class DataEntryComponent {

  constructor(private services:DataService){}

  vUserid:string = "";
  vUsername:string = "";
  vPasswd:string = "";
  vStatus:string = "";

  data:any;
  post:any;

  ngOnInit(){
    this.services.getUserMasterData().subscribe(res => {
      this.data = res; 
      console.log(this.data);
    })
  }

  doInsertRecord(){
    this.services.doInsertData().subscribe();
  }

  doUpdateRecord(){
    this.services.doUpdateData().subscribe();
  }

  doDeleteRecord(){
    this.services.doDeleteData().subscribe(res => {
      this.data = res; 
      console.log(this.data);
    });
  }

   

  doAdd(){
    this.services
    .doAddData(this.vUserid, this.vUsername, this.vPasswd, this.vStatus)
    .subscribe(res => {
      this.data = res; 
      console.log(this.data);
    });

  }

  doUpdate(){
    this.services
    .doPutData(this.vUserid, this.vUsername, this.vPasswd, this.vStatus)
    .subscribe(res => {
      this.data = res; 
      console.log(this.data);
    });

  }

  doDelete(){
    this.services.doDelData(this.vUserid).subscribe(res => {
      this.data = res; 
      console.log(this.data);
    });
  }
}
