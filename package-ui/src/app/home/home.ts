import { Component, inject, OnInit, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from "primeng/button";
import { TabsModule } from 'primeng/tabs';
import { HttpService } from '../services/http-service';
import { Package } from '../models/package.interface';
import { TableModule } from 'primeng/table';
import { PackageTable } from "../shared/package-table/package-table";
import { SelectButtonChangeEvent, SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { SocketService } from '../services/socket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CardModule, ButtonModule, TabsModule, TableModule, PackageTable, SelectButtonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  private httpService = inject(HttpService);
  private socketService = inject(SocketService);
  private socketSubscription: Subscription | undefined;

  packages = signal<Package[]>([]);

  tabIndex = 0;
  server = 'node';
  stateOptions = [
    { label: 'Node', value: 'node' },
    { label: 'Python', value: 'python' }
  ];

  ngOnInit(): void {
    this.getUnsortedPackages();
  }

  onServerChange(event: SelectButtonChangeEvent): void {
    if (event.value === 'node') {
      this.getUnsortedPackages();
    } else {
      this.getUnsortedPackagesPython();
    }
  }

  setTabIndex(index: number) {
    this.tabIndex = index;

    // Disconnect socket if not on Real Time tab (index 2)
    if (this.tabIndex !== 2) {
      if (this.socketSubscription) {
        this.socketSubscription?.unsubscribe();
        this.socketSubscription = undefined;
      }
      this.socketService.disconnect();
    }

    if (this.tabIndex === 2) {
      this.socketService.connect();
      // Unsubscribe previous if any (safeguard)
      if (this.socketSubscription) this.socketSubscription.unsubscribe();

      this.socketSubscription = this.socketService.onEvent('packages').subscribe(response => {
        this.packages.set(response.packages);
      });
    } else {
      // Logic for refreshing data when switching to other tabs
      if (this.server === 'node') {
        this.getUnsortedPackages();
      } else {
        this.getUnsortedPackagesPython();
      }
    }
  }

  sortPackages() {
    if (this.server === 'node') {
      this.httpService.sortPackages(this.packages()).subscribe(response => {
        this.packages.set(response.packages);
      });
    } else {
      this.httpService.sortPackagesPython(this.packages()).subscribe(response => {
        this.packages.set(response.packages);
      });
    }
  }

  getUnsortedPackages() {
    this.httpService.getPackagesUnsorted().subscribe(response => {
      this.packages.set(response.packages);
    });
  }

  getUnsortedPackagesPython() {
    this.httpService.getPackagesUnsortedPython().subscribe(response => {
      this.packages.set(response.packages);
    });
  }

}
