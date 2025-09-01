import { Component, inject } from '@angular/core';
import { BillionaireService } from '../../billionaire-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [RouterModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  public service = inject(BillionaireService);
}
