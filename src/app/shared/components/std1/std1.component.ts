import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { IStudent } from '../../models/std';
import { ServicesService } from '../../services.service';

@Component({
  selector: 'app-std1',
  templateUrl: './std1.component.html',
  styleUrls: ['./std1.component.css']
})
export class Std1Component implements OnInit {

  isInEditMode:boolean=false;
  editId!:string;

  @ViewChild('fname1') fname1!:ElementRef;
  @ViewChild('lname1') lname1!:ElementRef;
  @ViewChild('email1') email1!:ElementRef;
  @ViewChild('contact1') contact1!:ElementRef;
  


  studentsArray1: Array<IStudent> = [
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
    if(
    this.fname1.nativeElement.value.length===0&&
    this.lname1.nativeElement.value.length===0&&
    this.email1.nativeElement.value.length===0&&
    this.contact1.nativeElement.value.length===0){
      let stdObj:IStudent={
        fname:this.fname1.nativeElement.value,
        lname:this.lname1.nativeElement.value,
        contact:this.contact1.nativeElement.value,
        email:this.email1.nativeElement.value,
        stdId:Date.now().toString()
      }
      this.studentsArray1.push(stdObj);
      this.fname1.nativeElement.value='';
      this.lname1.nativeElement.value='';  
      this.contact1.nativeElement.value='';
      this.email1.nativeElement.value=''
      this._snackBar.showMsg(`Student with id ${stdObj.stdId} Added Successfully!!!`); 
    }else{
      this._snackBar.showMsg('plzz add student data');
    }

    }
  trackById(index:number,s1:IStudent){
    return s1.stdId;
  }
  onStudentRemove(stdId:string){
    let getIndex=this.studentsArray1.findIndex(s1=>s1.stdId===stdId);
    if(getIndex!==-1){
      this.studentsArray1.splice(getIndex,1);
      this._snackBar.showMsg(`Student With Id ${stdId} Removed Successfully!!!`);
    }
  }
  onStudentEdit(s1:IStudent){
    this.fname1.nativeElement.value=s1.fname;
    this.lname1.nativeElement.value=s1.lname;
    this.email1.nativeElement.value=s1.email;
    this.contact1.nativeElement.value=s1.contact;
    this.editId=s1.stdId;
    this.isInEditMode=true;
  }
  onStudentUpdate(){
    if(this.fname1.nativeElement.value.length>0&&
      this.lname1.nativeElement.value.length>0&&
      this.email1.nativeElement.value.length>0&&
      this.contact1.nativeElement.value.length>0
    ){
      this._snackBar.showMsg("can't modify!!!");
      return;
    }
    let updateObj:IStudent={
      fname:this.fname1.nativeElement.value,
      lname:this.lname1.nativeElement.value,
      email:this.email1.nativeElement.value,
      contact:this.contact1.nativeElement.value,
      stdId:this.editId
    }
    let getIndex=this.studentsArray1.findIndex(s1=>s1.stdId===updateObj.stdId);
    if(getIndex!==-1){
    this.studentsArray1[getIndex]=updateObj;
    this.fname1.nativeElement.value='';
    this.lname1.nativeElement.value='';
    this.contact1.nativeElement.value='';
    this.email1.nativeElement.value='';
    this._snackBar.showMsg(`Student With Id ${updateObj.stdId} Updated Successfully!!!`) ;
    }
    this.isInEditMode=false;
    this.editId='';
    
  }



  constructor(private _snackBar:ServicesService) { }

  ngOnInit(): void {
  }

}
