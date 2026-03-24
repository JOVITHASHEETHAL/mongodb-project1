// ================= DATABASE =================
use iotDB


// ================= DEVICES =================
db.devices.insertMany([
  {
    _id: ObjectId("69c16c06c00b3b8189267511"),
    name: "Temp Sensor 1",
    location: "Chennai",
    status: "active"
  },
  {
    _id: ObjectId("69c16c06c00b3b8189267512"),
    name: "Humidity Sensor",
    location: "Mumbai",
    status: "inactive"
  }
])


// ================= TELEMETRY =================
db.telemetry.insertMany([
  {
    deviceId: ObjectId("69c16c06c00b3b8189267511"),
    temperature: 32,
    humidity: 70,
    timestamp: new Date()
  }
])


// ================= FUNCTIONS =================

// 🔹 ADD DEVICE
function addDevice(name, location) {
  if (!name || !location) {
    print("❌ Invalid device details")
    return
  }

  db.devices.insertOne({
    name: name,
    location: location,
    status: "active"
  })

  print("✅ Device added")
}


// 🔹 ADD TELEMETRY
function addTelemetry(deviceId, temp, hum) {
  if (temp == null || hum == null) {
    print("❌ Invalid telemetry data")
    return
  }

  const device = db.devices.findOne({ _id: ObjectId(deviceId) })

  if (!device) {
    print("❌ Device not found")
    return
  }

  db.telemetry.insertOne({
    deviceId: ObjectId(deviceId),
    temperature: temp,
    humidity: hum,
    timestamp: new Date()
  })

  print("✅ Telemetry added")
}


// 🔹 GET DEVICE DATA
function getDeviceData(deviceId) {
  const device = db.devices.findOne({ _id: ObjectId(deviceId) })

  if (!device) {
    print("❌ Device not found")
    return
  }

  db.telemetry.find({
    deviceId: ObjectId(deviceId)
  }).forEach(printjson)
}


// 🔹 GET LATEST TELEMETRY
function getLatest(deviceId) {
  db.telemetry.find({
    deviceId: ObjectId(deviceId)
  }).sort({ timestamp: -1 }).limit(1).forEach(printjson)
}


// 🔹 UPDATE DEVICE STATUS
function updateDeviceStatus(deviceId, status) {
  if (!["active", "inactive"].includes(status)) {
    print("❌ Invalid status")
    return
  }

  const result = db.devices.updateOne(
    { _id: ObjectId(deviceId) },
    { $set: { status: status } }
  )

  if (result.matchedCount === 0) {
    print("❌ Device not found")
    return
  }

  print("✅ Status updated")
}


// 🔹 DELETE DEVICE
function deleteDevice(deviceId) {
  const result = db.devices.deleteOne({
    _id: ObjectId(deviceId)
  })

  if (result.deletedCount === 0) {
    print("❌ Device not found")
    return
  }

  // Optional: delete telemetry as well
  db.telemetry.deleteMany({ deviceId: ObjectId(deviceId) })

  print("🗑️ Device deleted")
}