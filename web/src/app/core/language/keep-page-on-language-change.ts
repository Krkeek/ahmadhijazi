import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, BaseRouteReuseStrategy } from '@angular/router';

@Injectable()
export class KeepPageOnLanguageChange extends BaseRouteReuseStrategy {
  override shouldReuseRoute(future: ActivatedRouteSnapshot, current: ActivatedRouteSnapshot): boolean {
    const isSamePage =
      future.component !== null &&
      future.component === current.component &&
      future.data['page'] === current.data['page'];
    return isSamePage || super.shouldReuseRoute(future, current);
  }
}
