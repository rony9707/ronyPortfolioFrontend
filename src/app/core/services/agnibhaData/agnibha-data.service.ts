import { Injectable, computed, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IAgnibhaProfile } from '../../../shared/interface/IAgnibhaProfile.interface';

@Injectable({
  providedIn: 'root',
})
export class AgnibhaDataService {
  private readonly profileSignal = signal<IAgnibhaProfile | null>(null);
  readonly profile = this.profileSignal.asReadonly();

  readonly info = computed(() => this.profile()?.info ?? []);
  readonly socialLinks = computed(() => this.profile()?.socialLinks ?? []);
  readonly skills = computed(() => this.profile()?.skills ?? []);
  readonly songs = computed(() => this.profile()?.songs ?? []);
  readonly experiences = computed(() => this.profile()?.experiences ?? []);
  readonly portfolios = computed(() => this.profile()?.portfolios ?? []);
  readonly certificates = computed(() => this.profile()?.certificates ?? []);
  readonly meterics = computed(() => this.profile()?.meterics ?? []);

  private userDataSubject = new BehaviorSubject<IAgnibhaProfile | null>(null);
  readonly userData$ = this.userDataSubject.asObservable();

  setUserData(data: IAgnibhaProfile) {
    this.profileSignal.set(data);
    this.userDataSubject.next(data);
  }

  getUserData(): IAgnibhaProfile | null {
    return this.profileSignal();
  }
}
