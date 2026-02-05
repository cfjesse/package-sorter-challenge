import { Component, input } from '@angular/core';
import { Package, PackageType } from '../models/package.interface';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-package-table',
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './package-table.html',
  styleUrl: './package-table.scss',
})
export class PackageTable {

  packages = input<Package[]>([]);
  sortType = input<string>('api');
  tagMap: Record<string, 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast'> = {
    [PackageType.STANDARD]: 'info',
    [PackageType.SPECIAL]: 'warn',
    [PackageType.REJECTED]: 'danger'
  }
  getSeverity(type: any): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined {
    return this.tagMap[type as PackageType];
  }

  calculateSeverity(pkg: Package): { severity: 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast'; value: string } {
    const maxSingleDimension = 150;
    const maxMass = 20;

    const isBulky = pkg.width > maxSingleDimension || pkg.height > maxSingleDimension || pkg.length > maxSingleDimension;
    const isHeavy = pkg.mass > maxMass;

    if (isBulky && isHeavy) {
      return { severity: 'danger', value: 'Rejected' };
    } else if (isBulky || isHeavy) {
      return { severity: 'warn', value: 'Special' };
    } else {
      return { severity: 'info', value: 'Standard' };
    }
  }
}
