import { Component, inject } from '@angular/core';
import { BillionaireService } from '../../billionaire-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  public service = inject(BillionaireService);
  public activatedRoute = inject(ActivatedRoute);
  public id = this.activatedRoute.snapshot.paramMap.get('id');
  public index = Number(this.id);
}
