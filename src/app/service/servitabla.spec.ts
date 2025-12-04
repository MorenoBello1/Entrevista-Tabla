import { TestBed } from '@angular/core/testing';

import { Servitabla } from './servitabla';

describe('Servitabla', () => {
  let service: Servitabla;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servitabla);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
