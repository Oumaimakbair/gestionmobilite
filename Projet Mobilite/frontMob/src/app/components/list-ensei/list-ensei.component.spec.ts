import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEnseiComponent } from './list-ensei.component';

describe('ListEnseiComponent', () => {
  let component: ListEnseiComponent;
  let fixture: ComponentFixture<ListEnseiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListEnseiComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListEnseiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
