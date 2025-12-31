import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCanditatureComponent } from './list-canditature.component';

describe('ListCanditatureComponent', () => {
  let component: ListCanditatureComponent;
  let fixture: ComponentFixture<ListCanditatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListCanditatureComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListCanditatureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
