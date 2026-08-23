import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ITodo } from '../../models/todo';
import { ServicesService } from '../../services.service';


@Component({
  selector: 'app-todo1',
  templateUrl: './todo1.component.html',
  styleUrls: ['./todo1.component.css']
})
export class Todo1Component implements OnInit {
  editId !:string;
  isInEditMode:boolean=false;
  @ViewChild('todoItem1') todoItem1!:ElementRef;

todosArray1: Array<ITodo> = [
  { todoId: 'T001', todoItem: 'Learn Angular' },
  { todoId: 'T002', todoItem: 'Practice TypeScript' },
  { todoId: 'T003', todoItem: 'Complete CRUD' },
  { todoId: 'T004', todoItem: 'Learn RxJS' },
  { todoId: 'T005', todoItem: 'Practice Bootstrap' }
];

onTodoAdd(){
  if(this.todoItem1.nativeElement.value.trim().length>0){
  let todoObj:ITodo={
    todoItem:this.todoItem1.nativeElement.value,
    todoId:Date.now().toString()
  }
  this.todosArray1.push(todoObj);
  this.todoItem1.nativeElement.value=''
  this._snackBar.showMsg(`TODO With Id ${todoObj.todoId} Added SuccessFully!!!`)
}else{
  this._snackBar.showMsg(`plzzz Add Valid TODO`);
}
}
trackById(index:number,t1:ITodo){
  return t1.todoId;
}

onTodoRemove(todoId:string){
  let isConfirm=confirm(`Are You Sure You Want to Remove This TODO`)
  if(isConfirm){
    let getIndex=this.todosArray1.findIndex(t1=>t1.todoId===todoId);
    if(getIndex!==-1){
    this.todosArray1.splice(getIndex,1)
    this._snackBar.showMsg(`TODO With id ${todoId} removed Successfully!!!`)
    }
  }
}
onTodoEdit(t1:ITodo){
  this.todoItem1.nativeElement.value=t1.todoItem;
  this.editId=t1.todoId;
  this.isInEditMode=true;
  
}
onTodoUpdate(){
  if(this.todoItem1.nativeElement.value.trin().length===0){
    this._snackBar.showMsg(`can't Modify Empty TODO`)
    return;
  }
  let updateObj:ITodo={
    todoItem:this.todoItem1.nativeElement.value,
    todoId:this.editId
  }
  let getIndex=this.todosArray1.findIndex(t1=>t1.todoId===updateObj.todoId);
  if(getIndex!==-1){
    this.todosArray1[getIndex]=updateObj;
  }
  this.todoItem1.nativeElement.value=''
  this._snackBar.showMsg(`TODO with Id ${updateObj.todoId} Updated Successfully!!!`);
  this.editId=''
  this.isInEditMode=false;
}

  constructor(private _snackBar:ServicesService) { }

  ngOnInit(): void {
  }

}
