
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Profile {
  name: string;
  email: string;
  jobTitle: string;
  timezone: string;
}

interface Preferences {
  darkMode: boolean;
  compactLayout: boolean;
  emailNotifications: boolean;
  taskReminders: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  message = '';

  profile: Profile = {
    name: 'Waqas Khan',
    email: 'waqas@example.com',
    jobTitle: 'Software Developer',
    timezone: 'Asia/Kolkata'
  };

  preferences: Preferences = {
    darkMode: false,
    compactLayout: false,
    emailNotifications: true,
    taskReminders: true
  };

  ngOnInit(): void {
    this.loadSettings();
  }

  saveProfile(): void {
    localStorage.setItem(
      'dailyflow-profile',
      JSON.stringify(this.profile)
    );

    this.message = 'Profile information saved successfully.';
  }

  savePreferences(): void {
    localStorage.setItem(
      'dailyflow-preferences',
      JSON.stringify(this.preferences)
    );

    this.applyPreferences();

    this.message = 'Preferences saved successfully.';
  }

  saveNotifications(): void {
    localStorage.setItem(
      'dailyflow-preferences',
      JSON.stringify(this.preferences)
    );

    this.message = 'Notification settings saved successfully.';
  }

  loadSettings(): void {
    const savedProfile = localStorage.getItem('dailyflow-profile');
    const savedPreferences = localStorage.getItem('dailyflow-preferences');

    if (savedProfile) {
      try {
        this.profile = {
          ...this.profile,
          ...JSON.parse(savedProfile)
        };
      } catch {
        localStorage.removeItem('dailyflow-profile');
      }
    }

    if (savedPreferences) {
      try {
        this.preferences = {
          ...this.preferences,
          ...JSON.parse(savedPreferences)
        };
      } catch {
        localStorage.removeItem('dailyflow-preferences');
      }
    }

    this.applyPreferences();
  }

  applyPreferences(): void {
    const theme = this.preferences.darkMode ? 'dark' : 'light';

    document.documentElement.setAttribute(
      'data-coreui-theme',
      theme
    );

    document.body.classList.toggle(
      'compact-layout',
      this.preferences.compactLayout
    );
  }
}
