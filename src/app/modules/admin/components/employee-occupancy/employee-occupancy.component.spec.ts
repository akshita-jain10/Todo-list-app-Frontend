import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeOccupancyComponent } from './employee-occupancy.component';

describe('EmployeeOccupancyComponent', () => {
  let component: EmployeeOccupancyComponent;
  let fixture: ComponentFixture<EmployeeOccupancyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeOccupancyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeOccupancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
