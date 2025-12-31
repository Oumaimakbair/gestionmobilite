import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjecoleComponent } from './ajecole.component';

describe('AjecoleComponent', () => {
  let component: AjecoleComponent;
  let fixture: ComponentFixture<AjecoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjecoleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AjecoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
