import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { Studentservice } from '../../service/student.service';
import { MatDialogConfig } from '@angular/material/dialog';
import { GetCofirmComponent } from '../get-cofirm/get-cofirm.component';
import { MatDialog } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackBar.service';


@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {


  studentsArr: Array<Istudent>=[];
// isEditMode: any;
// stdForm: any;
// onUpdate: any;


  constructor(
   private _Studentservice: Studentservice,
  private _matDialog: MatDialog,
  private _snackBarService: SnackbarService

  ) { }

  ngOnInit(): void {
  this.getAllStudents();
}

getAllStudents() {
  this._Studentservice.fetchStudents()
    .subscribe({
      next: (res) => {
        this.studentsArr = res;
        console.log(this.studentsArr);
      },
      error: (err) => {
        console.log(err);
      }
    });
}

onRemove(id: string) {

    let matConfig = new MatDialogConfig()

    matConfig.width = '350px'

    matConfig.disableClose = true

    matConfig.data = `Are you sure, you want to remove student with ID ${id}`

    let matRef = this._matDialog.open(GetCofirmComponent, matConfig)

    matRef.afterClosed()
      .subscribe(res => {

        if (res) {

         this._Studentservice.removeStudent(id)
  .subscribe({
           
             next: (res: { msg: string }) => {
  this._snackBarService.openSnackBar(res.msg);
},
error: (err: { msg: string }) => {
  this._snackBarService.openSnackBar(err.msg);
}
            })
        }
      })
  }


   onEdit(std: Istudent) {
  this._Studentservice.emitEditStd(std);
}
  
}
