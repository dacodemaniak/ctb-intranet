import { TestBed } from '@angular/core/testing';

import { HomeEventService } from './home-event.service';

describe('HomeEventService', () => {
  let service: HomeEventService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomeEventService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
