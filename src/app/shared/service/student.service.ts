import { Injectable } from "@angular/core";
import { IRes, Istudent } from "../models/student";

import { Observable, Subject, of } from 'rxjs';

@Injectable({
    providedIn:'root'
})


export class Studentservice{
 
  
    

    stdArr:Array<Istudent>=[
        {
             fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: false
        },
        {
      fname: 'May',
      lname: 'Doe',
      email: 'May@gmail.com',
      contact: 1234567890,
      stdId: '124',
      isActive: true
    },
    {
      fname: 'riya',
      lname: 'patil',
      email: 'riya@gmail.com',
      contact: 1234567876,
      stdId: '126',
      isActive: false
    }
    ]
 

    private editStdSub$ : Subject<Istudent> = new Subject()
     editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
     constructor(){}


       emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
       }


  fetchStudents(): Observable<Istudent[]> {
    return of (this.stdArr)
  }


 createStudent(student: Istudent): Observable<IRes<Istudent>> {
    this.stdArr.push(student)
    return of({
      msg: `The student with id ${student.stdId} added successfully !!!`,
      data: student
    })
  }








  updateStudent(updatedStd: Istudent): Observable<IRes<Istudent>> {
  let GET_INDEX = this.stdArr.findIndex(
    s => s.stdId === updatedStd.stdId
  );

  this.stdArr[GET_INDEX] = updatedStd;

  return of({
    msg: `The Student with Id ${updatedStd.stdId} is Updated successfully !!!`,
    data: updatedStd
  });
}
    
      removeStudent(id: string): Observable<IRes<Istudent>> {

    let GET_INDEX = this.stdArr.findIndex(std => std.stdId === id)

    let REMOVED_STD = this.stdArr.splice(GET_INDEX, 1)

    return of({
      msg: `The Student with id ${REMOVED_STD[0].stdId} is removed successfully !!!`,
      data: REMOVED_STD[0]
    })
  }
  }

