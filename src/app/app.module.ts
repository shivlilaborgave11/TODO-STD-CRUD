import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { Todo1Component } from './shared/components/todo1/todo1.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { Todo2Component } from './shared/components/todo2/todo2.component';
import { Todo3Component } from './shared/components/todo3/todo3.component';
import { FormsModule } from '@angular/forms';
import { Std1Component } from './shared/components/std1/std1.component';
import { Std2Component } from './shared/components/std2/std2.component';
import { Std3Component } from './shared/components/std3/std3.component';

@NgModule({
  declarations: [
    AppComponent,
    Todo1Component,
    Todo2Component,
    Todo3Component,
    Std1Component,
    Std2Component,
    Std3Component
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
