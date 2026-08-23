import { Component, OnInit } from '@angular/core';
import {ITodo} from '../../models/todo';
import { ServicesService } from '../../services.service';


@Component({
  selector: 'app-todo2',
  templateUrl: './todo2.component.html',
  styleUrls: ['./todo2.component.css']
})
export class Todo2Component implements OnInit {
  isInEditMode:boolean=false;
  editId !:string;

  todosArray2: Array<ITodo> = [
  { todoId: 'T101', todoItem: 'Complete assignment' },
  { todoId: 'T102', todoItem: 'Read Angular documentation' },
  { todoId: 'T103', todoItem: 'Create Todo component' },
  { todoId: 'T104', todoItem: 'Practice data binding' },
  { todoId: 'T105', todoItem: 'Push project to GitHub' }
];


  onTodoAdd(todoItem2:HTMLInputElement){
    if(todoItem2.value.length>0){
    let todoObj:ITodo={
      todoItem:todoItem2.value,
      todoId:Date.now().toString(),
    }
    this.todosArray2.push(todoObj);
    todoItem2.value='';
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
      let getIndex=this.todosArray2.findIndex(t2=>t2.todoId===todoId)
      if(getIndex!==-1){
        this.todosArray2.splice(getIndex,1);
        this._snackBar.showMsg(`TODO With id ${todoId} removed Successfully!!!`);
      }
    }


  }
  onTodoEdit(todoItem2:HTMLInputElement,t2:ITodo){
    todoItem2.value=t2.todoItem;
    this.editId=t2.todoId;
    this.isInEditMode=true;
  }
  onTodoUpdate(todoItem2:HTMLInputElement){
    if(todoItem2.value.trim().length===0){
       this._snackBar.showMsg(`can't Modify Empty TODO`);
       return;
    }
    let updateObj:ITodo={
      todoItem:todoItem2.value,
      todoId:this.editId,
    }
    let getIndex=this.todosArray2.findIndex(t2=>t2.todoId===updateObj.todoId);
    if(getIndex!==-1){
      this.todosArray2[getIndex]=updateObj;
      todoItem2.value='';
      this._snackBar.showMsg(`TODO with Id ${updateObj.todoId} Updated Successfully!!!`);
    }
    this.editId='';
    this.isInEditMode=false;
  }
  

  constructor(private _snackBar:ServicesService) { }

  ngOnInit(): void {
  }
}

        
