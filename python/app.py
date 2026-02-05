from flask import Flask, jsonify, request
from flask_cors import CORS
from packageLogic import PackageLogic

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route('/api/status', methods=['GET'])
def healthCheck():
    return jsonify({"message": "Python server is running"})

@app.route('/api/packages/unsorted', methods=['GET'])
def getPackagesUnsorted():

    packageLogic = PackageLogic()
    return jsonify({
        "packages": packageLogic.generateRandomPackages()
    })

@app.route('/api/packages/sort', methods=['POST'])
def getPackagesSorted():
    packages = request.json["packages"]
    packageLogic = PackageLogic()
    return jsonify({ 
        "packages": packageLogic.sortPackages(packages) 
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
