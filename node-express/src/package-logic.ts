import { APP_CONSTANTS as constants, DESTINATIONS } from "./models/app.constants";
import { Package, PackageType } from "./models/package.interface";



export function generateRandomNumber(min: number = 1, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateRandomPackages(min = 20, max = 50): Package[] {
  const packageCount = generateRandomNumber(min, max);

  return Array.from({ length: packageCount }, () => {
    const destinationIndex = generateRandomNumber(0, DESTINATIONS.length - 1);
    const timeStamp = new Date();
    return {
      id: `${timeStamp.getMilliseconds()}-${timeStamp.getMinutes()}-${generateRandomNumber(1000, 9999)}`,
      width: generateRandomNumber(25, constants.maxSingleDimension),
      height: generateRandomNumber(25, constants.maxSingleDimension),
      length: generateRandomNumber(25, constants.maxSingleDimension * 2),
      mass: generateRandomNumber(1, constants.maxMass * 2),
      destination: DESTINATIONS[destinationIndex] || 'unknown',
    }
  })

}

export function bulkyPackage(pkg: Package): boolean {
  const { width, height, length } = pkg;
  return width > constants.maxSingleDimension || height > constants.maxSingleDimension || length > constants.maxSingleDimension;
}

export function sortPackages(packages: Package[]): Package[] {
  packages.forEach(pkg => {
    if (pkg.mass > constants.maxMass && bulkyPackage(pkg)) {
      pkg.type = PackageType.REJECTED;
    } else if (pkg.mass > constants.maxMass || bulkyPackage(pkg)) {
      pkg.type = PackageType.SPECIAL;
    } else {
      pkg.type = PackageType.STANDARD;
    }
  });
  return packages;
}


