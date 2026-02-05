import random
from datetime import datetime

class PackageLogic:
    def __init__(self):
        self.constants = {
            "maxSingleDimension": 100,
            "maxMass": 1000,
            "maxVolume": 1000000,
            "destinations": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"]
        }

    def generateRandomNumber(self, min: int, max: int) -> int:
        return random.randint(min, max)

    def generateRandomPackages(self, min: int = 50, max: int = 100) -> list[dict]:
        packageCount = self.generateRandomNumber(min, max)
        packages = []
        for _ in range(packageCount):
            destinationIndex = self.generateRandomNumber(0, len(self.constants["destinations"]) - 1)
            timeStamp = datetime.now()
            packages.append({
                "id": f"{timeStamp.microsecond}-{timeStamp.minute}-{self.generateRandomNumber(1000, 9999)}",
                "width": self.generateRandomNumber(25, self.constants["maxSingleDimension"]),
                "height": self.generateRandomNumber(25, self.constants["maxSingleDimension"]),
                "length": self.generateRandomNumber(25, self.constants["maxSingleDimension"] * 2),
                "mass": self.generateRandomNumber(1, self.constants["maxMass"] * 2),
                "destination": self.constants["destinations"][destinationIndex] or 'unknown'
            })
        return packages

    def bulkyPackage(self, pkg: dict) -> bool:
        return pkg["width"] > self.constants["maxSingleDimension"] or pkg["height"] > self.constants["maxSingleDimension"] or pkg["length"] > self.constants["maxSingleDimension"]

    def sortPackages(self, packages: list[dict]) -> list[dict]:
        for pkg in packages:
            if pkg["mass"] > self.constants["maxMass"] and self.bulkyPackage(pkg):
                pkg["type"] = "rejected"
            elif pkg["mass"] > self.constants["maxMass"] or self.bulkyPackage(pkg):
                pkg["type"] = "special"
            else:
                pkg["type"] = "standard"
        return packages