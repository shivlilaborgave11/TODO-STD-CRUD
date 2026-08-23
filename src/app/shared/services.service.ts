import { validateHorizontalPosition, validateVerticalPosition } from '@angular/cdk/overlay';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  showMsg(msg:string){
    this._snackBar.open(msg,'close',
    {
     horizontalPosition:'left',
     verticalPosition:'top',
     duration:3000
    })
  }

  constructor(private _snackBar:MatSnackBar) { }
}
