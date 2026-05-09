import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { forkJoin } from 'rxjs';

import { SysadminApiService } from '@core/services/sysadmin-api.service';
import { SysadminDashboardDto } from '@core/models/sysadminDashboard.model';

import { SysadminSidebarComponent } from './sidebar/sidebar.component';
import { SysadminHeaderComponent } from './header/header.component';
import { SysadminContentComponent } from './content/content.component';
import { DEFAULT_DASHBOARD_SETTINGS, DEFAULT_AVATAR_URL } from './sysadmin-panel.const';

@Component({
  selector: 'mdcr-sysadmin-panel',
  templateUrl: './sysadmin-panel.component.html',
  styleUrl: './sysadmin-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SysadminSidebarComponent, SysadminHeaderComponent, SysadminContentComponent],
})
export class SysadminPanelComponent implements OnInit {
  private readonly sysadminApiService = inject(SysadminApiService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly dashboard = signal<SysadminDashboardDto>(DEFAULT_DASHBOARD_SETTINGS);
  public readonly avatarUrl = signal<string>(DEFAULT_AVATAR_URL);
  public readonly isLoaded = signal(false);

  public ngOnInit(): void {
    this.loadSysadminData();
  }

  private loadSysadminData(): void {
    forkJoin({
      dashboard: this.sysadminApiService.getSysadminDashboard(),
      avatar: this.sysadminApiService.getSysadminAvatar(),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ dashboard, avatar }) => {
          this.dashboard.set(dashboard);
          const avatarObjUrl = URL.createObjectURL(avatar);
          this.avatarUrl.set(avatarObjUrl);

          this.isLoaded.set(true);
        },
        error: () => {
          this.isLoaded.set(true);
        },
      });
  }
}
