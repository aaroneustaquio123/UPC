import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuroraBgComponent } from '../shared/aurora-bg/aurora-bg.component';
import { BuhoLogoComponent } from '../buho-logo/buho-logo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AuroraBgComponent, BuhoLogoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}
