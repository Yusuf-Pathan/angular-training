import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChequePrintRoutingModule } from './cheque-print-routing.module';
import { ChequePrintComponent } from './cheque-print.component';


@NgModule({
  declarations: [
    ChequePrintComponent
  ],
  imports: [
    CommonModule,
    ChequePrintRoutingModule
  ]
})
export class ChequePrintModule { }
