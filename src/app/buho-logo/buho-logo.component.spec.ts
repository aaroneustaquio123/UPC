import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuhoLogoComponent } from './buho-logo.component';

describe('BuhoLogoComponent', () => {
  let component: BuhoLogoComponent;
  let fixture: ComponentFixture<BuhoLogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuhoLogoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuhoLogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
