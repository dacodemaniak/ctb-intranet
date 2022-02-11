import { TestBed } from '@angular/core/testing';

import { HasToSigninGuard } from './has-to-signin.guard';

describe('HasToSigninGuard', () => {
  let guard: HasToSigninGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(HasToSigninGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
