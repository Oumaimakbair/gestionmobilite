import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReponseOffreComponent } from './reponse-offre.component';

describe('ReponseOffreComponent', () => {
  let component: ReponseOffreComponent;
  let fixture: ComponentFixture<ReponseOffreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReponseOffreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReponseOffreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
