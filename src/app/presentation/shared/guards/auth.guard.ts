import { isPlatformBrowser } from "@angular/common";
import { inject, Injectable, PLATFORM_ID } from "@angular/core";
import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class AuthGuard {
  private platformId = inject(PLATFORM_ID);

  async canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean> {

    if (!isPlatformBrowser(this.platformId)) {
        return false;
    }

    const role = localStorage.getItem("access_role");
    
    if (role !== "admin") {
      return false;
    }
    return true;
  }
}