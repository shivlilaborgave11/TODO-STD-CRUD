import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../models/std';
import { ServicesService } from '../../services.service';

@Component({
  selector: 'app-std2',
  templateUrl: './std2.component.html',
  styleUrls: ['./std2.component.css'],

  
})
export class Std2Component implements OnInit {
  isInEditMode:boolean=false;
  editId!:string;

  studentsArray2: Array<IStudent> = [
  {
    stdId: 'S101',
    fname: 'Akash',
    lname: 'More',
    email: 'akash.more@gmail.com',
    contact: '9123456780'
  },
  {
    stdId: 'S102',
    fname: 'Neha',
    lname: 'Jadhav',
    email: 'neha.jadhav@gmail.com',
    contact: '9123456781'
  },
  {
    stdId: 'S103',
    fname: 'Vikas',
    lname: 'Pawar',
    email: 'vikas.pawar@gmail.com',
    contact: '9123456782'
  },
  {
    stdId: 'S104',
    fname: 'Pooja',
    lname: 'Mane',
    email: 'pooja.mane@gmail.com',
    contact: '9123456783'
  },
  {
    stdId: 'S105',
    fname: 'Kunal',
    lname: 'Shinde',
    email: 'kunal.shinde@gmail.com',
    contact: '9123456784'
  }
];

onStudentAdd(fname2:HTMLInputElement,lname2:HTMLInputElement,email2:HTMLInputElement,contact2:HTMLInputElement){
  if(fname2.value.length>0&&
    lname2.value.length>0&&
    email2.value.length>0&&
    contact2.value.length>0
  ){
    let stdObj:IStudent={
      fname:fname2.value,
      lname:lname2.value,
      email:email2.value,
      contact:contact2.value,
      stdId:Date.now().toString()
    }
    this.studentsArray2.push(stdObj);
    fname2.value='';
    lname2.value='';
    email2.value='';
    contact2.value='';
    this._snackBar.showMsg(`student with id ${stdObj.stdId} Added SUCCESSFULLY!!!`)
  }else{
    this._snackBar.showMsg('plz add valid studend data')
  }
}
trackById(index:number,s2:IStudent){
  return s2.stdId;
}

onStudentRemove(stdId:String){
  let isConfirm=confirm(`Are you Sure You Want Remove This Student`)
  if(isConfirm){
    let getIndex=this.studentsArray2.findIndex(s2=>s2.stdId===stdId);
    if(getIndex!==-1){
      this.studentsArray2.splice(getIndex,1);
    }
    this._snackBar.showMsg(`student with id ${stdId} Removed Successfully!!!`);
  }
}
onStudentEdit(s2:IStudent,
  fname2:HTMLInputElement,
  lname2:HTMLInputElement,
  email2:HTMLInputElement,
  contact2:HTMLInputElement
){
  fname2.value=s2.fname;
  lname2.value=s2.lname;
  email2.value=s2.email;
  contact2.value=s2.contact;
  this.editId=s2.stdId;
}
onStudentUpdate(fname2:HTMLInputElement,
  lname2:HTMLInputElement,
  email2:HTMLInputElement,
  contact2:HTMLInputElement
){ 
  if(fname2.value.length>0&&
    lname2.value.length>0&&
    email2.value.length>0&&
    contact2.value.length>0
  ){
    
    this._snackBar.showMsg("can't modify!!!")
    return;
  }
  let updateObj:IStudent={
    fname:fname2.value,
    lname:lname2.value,
    email:email2.value,
    contact:contact2.value,
    stdId:this.editId
  }
  let getIndex=this.studentsArray2.findIndex(s2=>s2.stdId===updateObj.stdId);
  if(getIndex!==0){
    this.studentsArray2[getIndex]=updateObj;
  }
  fname2.value='';
  lname2.value='';
  email2.value='';
  contact2.value='';
  this._snackBar.showMsg(`Student with id ${updateObj.stdId} updated successfully!!!`);
  this.isInEditMode=false;
}

constructor(private _snackBar:ServicesService){}

  ngOnInit(): void {
  }

}
