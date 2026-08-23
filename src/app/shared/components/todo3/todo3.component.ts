import { Component, OnInit } from '@angular/core';
import {ITodo} from '../../models/todo';
import { ServicesService } from '../../services.service';

@Component({
  selector: 'app-todo3',
  templateUrl: './todo3.component.html',
  styleUrls: ['./todo3.component.css']
})
export class Todo3Component implements OnInit {
    isInEditMode:boolean=false;
    editId !:string;
    todoItem=''

    todosArray3: Array<ITodo> = [
  { todoId: 'T201', todoItem: 'Learn services' },
  { todoId: 'T202', todoItem: 'Practice dependency injection' },
  { todoId: 'T203', todoItem: 'Learn ViewChild' },
  { todoId: 'T204', todoItem: 'Practice ngModel' },
  { todoId: 'T205', todoItem: 'Build student CRUD' }
];

onTodoAdd(){
  if(this.todoItem.trim().length>0){
    let todoObj:ITodo={
    todoItem:this.todoItem,
    todoId:Date.now().toString()
  }
  this.todosArray3.push(todoObj);
  this.todoItem=''
   this._snackBar.showMsg(`TODO With Id ${todoObj.todoId} Added SuccessFully!!!`);
  }else{
   this._snackBar.showMsg(`plzzz Add Valid TODO`);
  }
}


 trackById(index:number,t2:ITodo){
    return t2.todoId;
 }

onTodoRemove(todoId:string){
   let isConfirm=confirm(`Are You Sure You Want to Remove This TODO`)
   if(isConfirm){
    let getIndex=this.todosArray3.findIndex(t3=>t3.todoId===todoId)
    if(getIndex!==-1){
      this.todosArray3.splice(getIndex,1);
      this._snackBar.showMsg(`TODO With id ${todoId} removed Successfully!!!`);
    }
   }

}
onTodoEdit(t3:ITodo){
  this.todoItem=t3.todoItem;
  this.editId=t3.todoId;
  this.isInEditMode=true;
}
onTodoUpdate(){
  if(this.todoItem.trim().length===0){
     this._snackBar.showMsg(`can't Modify Empty TODO`);
    return
    
  }
  let updateObj:ITodo={
    todoItem:this.todoItem,
    todoId:this.editId
  }
  let getIndex=this.todosArray3.findIndex(t3=>t3.todoId===updateObj.todoId);
  if(getIndex!==-1){
     this.todosArray3[getIndex]=updateObj;
     this.todoItem=''
    this._snackBar.showMsg(`TODO with Id ${updateObj.todoId} Updated Successfully!!!`);
  }
   this.editId=''
   this.isInEditMode=false;
}


  constructor(private _snackBar:ServicesService) { }

  ngOnInit(): void {
  }

}
