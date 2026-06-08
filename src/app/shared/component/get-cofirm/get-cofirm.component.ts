import { Component, Inject, Injectable, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-cofirm',
  templateUrl: './get-cofirm.component.html',
  styleUrls: ['./get-cofirm.component.scss']
})
export class GetCofirmComponent implements OnInit {

    msg !: string 

   constructor(
    @Inject(MAT_DIALOG_DATA) data : string,
    private _matDialogRef : MatDialogRef<GetCofirmComponent>
  ) { 
    this.msg = data
  }




  ngOnInit(): void {
  }

onClose(flag:boolean){
  this._matDialogRef.close(flag)



}
  
}
