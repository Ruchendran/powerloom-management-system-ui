import { TestBed } from '@angular/core/testing';

import { GenericData } from './generic-data';

describe('GenericData', () => {
  let service: GenericData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GenericData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
