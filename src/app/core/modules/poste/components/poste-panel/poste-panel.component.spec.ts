import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PostePanelComponent } from './poste-panel.component';

describe('PostePanelComponent', () => {
  let component: PostePanelComponent;
  let fixture: ComponentFixture<PostePanelComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PostePanelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PostePanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
