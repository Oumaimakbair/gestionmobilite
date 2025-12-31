import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminUnComponent } from './admin-un.component';

describe('AdminUnComponent', () => {
  let component: AdminUnComponent;
  let fixture: ComponentFixture<AdminUnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminUnComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminUnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
