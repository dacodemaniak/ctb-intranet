import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaceSlotComponent } from './place-slot.component';

describe('PlaceSlotComponent', () => {
  let component: PlaceSlotComponent;
  let fixture: ComponentFixture<PlaceSlotComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlaceSlotComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaceSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
