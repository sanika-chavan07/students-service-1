
import { NgForm } from '@angular/forms';
import { Studentservice } from '../../service/student.service';
import { SnackbarService } from '../../service/snackBar.service';
import { Istudent } from '../../models/student';
import { of } from 'rxjs';
 

import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isEditMode:boolean=false
editStd !: Istudent
@ViewChild('stdForm')stdForm!:NgForm

  constructor(
    private _studentService:Studentservice,
    private _snackBarService:SnackbarService
  ) { }

  ngOnInit(): void {
    this.patchStdInfo()
  }


  patchStdInfo(){

    this._studentService.editStdObs$.subscribe((std: any)=>{
      console.log(std);
      this.isEditMode=true
      this.editStd=std
      this.stdForm.form.patchValue(std)
      
      
      
    })
  }

   onStudentSubmit() {
    if (this.stdForm.valid) {
      let stdObj: Istudent = {
        ...this.stdForm.value,
        stdId: Date.now().toString()
      }
      this._studentService.createStudent(stdObj)
        .subscribe({
          next: (res: { msg: string; data: Istudent; }) => {
            this._snackBarService.openSnackBar(res.msg)
            this.stdForm.reset()
          },
          error: (err: { msg: string; }) => {
            this._snackBarService.openSnackBar(err.msg)
          }
        })
    }
  }
 


  onUpdate() {
    if (this.stdForm.valid) {
      let UPDATED_STD: Istudent = { ...this.stdForm.value, stdId: this.editStd.stdId }
      this._studentService.updateStudent(UPDATED_STD)
        .subscribe({
          next: (res: { msg: string; data: Istudent; }) => {
            this._snackBarService.openSnackBar(res.msg)
            this.stdForm.reset()
            this.isEditMode = false
          },
          error: (err: { error: string; }) => {
            this._snackBarService.openSnackBar(err.error)
          }
        })
    }
  }




    }
   

  



  

