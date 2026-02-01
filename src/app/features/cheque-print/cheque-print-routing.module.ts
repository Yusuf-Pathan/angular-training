import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChequePrintComponent } from './cheque-print.component';

const routes: Routes = [{ path: '', component: ChequePrintComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChequePrintRoutingModule { }
