import { TestBed } from '@angular/core/testing';

import { CriterService } from './criter.service';

describe('CriterService', () => {
  let service: CriterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CriterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
