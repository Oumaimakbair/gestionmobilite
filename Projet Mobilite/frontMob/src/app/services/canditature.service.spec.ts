import { TestBed } from '@angular/core/testing';

import { CanditatureService } from './canditature.service';

describe('CanditatureService', () => {
  let service: CanditatureService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CanditatureService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
