import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NvCandComponent } from './nv-cand.component';

describe('NvCandComponent', () => {
  let component: NvCandComponent;
  let fixture: ComponentFixture<NvCandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NvCandComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NvCandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
