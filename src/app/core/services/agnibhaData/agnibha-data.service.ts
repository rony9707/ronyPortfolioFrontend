import { Injectable, computed, signal } from '@angular/core';
import { IAgnibhaProfile } from '../../../shared/interface/IAgnibhaProfile.interface';
import agnibhaConfig from './agnibha.config.json';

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

  constructor() {
    this.loadProfileFromConfig();
  }

  setUserData(data: IAgnibhaProfile): void {
    this.profileSignal.set(data);
  }

  getUserData(): IAgnibhaProfile | null {
    return this.profileSignal();
  }

  loadProfileFromConfig(): IAgnibhaProfile {
    const profile = agnibhaConfig as unknown as IAgnibhaProfile;
    this.setUserData(profile);
    return profile;
  }
}
