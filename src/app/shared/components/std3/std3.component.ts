import { Component, OnInit } from '@angular/core';
import { ServicesService } from '../../services.service';
import { IStudent } from '../../models/std';

@Component({
  selector: 'app-std3',
  templateUrl: './std3.component.html',
  styleUrls: ['./std3.component.css']
})
export class Std3Component implements OnInit {
  isInEditMode:boolean=false;
  editId!:string;
  fname='';
  lname='';
  email='';
  contact='';

  studentsArray3: IStudent[] = [
  {
    stdId: 'S201',
    fname: 'Aditya',
    lname: 'Kulkarni',
    email: 'aditya.kulkarni@gmail.com',
    contact: '9988776655'
  },
  {
    stdId: 'S202',
    fname: 'Snehal',
    lname: 'Bhosale',
    email: 'snehal.bhosale@gmail.com',
    contact: '9988776656'
  },
  {
    stdId: 'S203',
    fname: 'Sagar',
    lname: 'Gaikwad',
    email: 'sagar.gaikwad@gmail.com',
    contact: '9988776657'
  },
  {
    stdId: 'S204',
    fname: 'Kavita',
    lname: 'Chavan',
    email: 'kavita.chavan@gmail.com',
    contact: '9988776658'
  },
  {
    stdId: 'S205',
    fname: 'Nikhil',
    lname: 'Thorat',
    email: 'nikhil.thorat@gmail.com',
    contact: '9988776659'
  }
];

  onStudentAdd(){
    if(this.fname.trim().length>0||
      this.lname.trim().length>0||
      this.email.trim().length>0||
      this.contact.trim().length>0
    ){
      let stdObj:IStudent={
        fname:this.fname,
        lname:this.lname,
        email:this.email,
        contact:this.contact,
        stdId:Date.now().toString()
      }
      this.studentsArray3.push(stdObj);
      this.fname='';
      this.lname='';
      this.email='';
      this.contact='';
      this._snackBar.showMsg(`Student with Id ${stdObj.stdId} Added successfully!!!`);
    }else{
      this._snackBar.showMsg(`plz add valid Student data`)
    }

  }
  trackById(index:number,s3:IStudent){
    return s3.stdId;
  }
  onStudentRemove(stdId:string){
    let isConfirm=confirm(`Are you Sure You Want Remove This Student`)
    if(isConfirm){
      let getIndex=this.studentsArray3.findIndex(s3=>s3.stdId===stdId);
      if(getIndex!==-1){
        this.studentsArray3.splice(getIndex,1);
        this._snackBar.showMsg(`Student With Id ${stdId} Removed Successfully!!!`)
      }
    }


  }
  onStudentEdit(s3:IStudent){
    this.fname=s3.fname;
    this.lname=s3.lname;
    this.email=s3.email;
    this.contact=s3.contact;
    this.editId=s3.stdId;
    this.isInEditMode=true;
  }
  onStudentUpdate(){
    if (this.fname.trim().length===0||
       this.lname.trim().length===0||
       this.email.trim().length===0||
       this.contact.trim().length===0){
        this._snackBar.showMsg(`plz add valid studen data...`)
        return;
       }
    let updateObj:IStudent={
      fname:this.fname,
      lname:this.lname,
      email:this.email,
      contact:this.contact,
      stdId:this.editId
    }
    let getIndex=this.studentsArray3.findIndex(s3=>s3.stdId===updateObj.stdId);
    if(getIndex!==-1){
      this.studentsArray3[getIndex]=updateObj;
       this.fname='';
       this.lname='';
       this.email='';
       this.contact='';
       this._snackBar.showMsg(`Student Wirh Id ${updateObj.stdId} updated Successfully!!!`);
    }
    this.editId='';
    this.isInEditMode=false;
    }
  constructor(private _snackBar:ServicesService) { }

  ngOnInit(): void {
  }

}
