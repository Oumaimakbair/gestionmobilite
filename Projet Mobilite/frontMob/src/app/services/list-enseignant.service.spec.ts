import { TestBed } from '@angular/core/testing';

import { ListEnseignantService } from './list-enseignant.service';

describe('ListEnseignantService', () => {
  let service: ListEnseignantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListEnseignantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
