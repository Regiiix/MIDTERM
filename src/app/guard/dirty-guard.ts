import { Injectable } from '@angular/core';
import {
  CanDeactivateFn,
} from '@angular/router';
import { Home } from '../home/home';

export const dirtyGuard: CanDeactivateFn<Home> = (component: Home) => {
  // Check if data is dirty (unsaved changes)
  if (component.isDirty) {
    return window.confirm('Unsaved changes detected, proceed anyway?');
  }
  return true;
};
