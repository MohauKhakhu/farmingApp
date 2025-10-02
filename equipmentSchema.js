// Equipment Schema
const equipmentSchema = new mongoose.Schema({
  name: String,
  type: String,
  purchaseDate: Date,
  lastMaintenance: Date,
  nextMaintenance: Date,
  status: { type: String, enum: ['Operational', 'Maintenance', 'Retired'] },
  maintenanceLogs: [{
    date: Date,
    type: String,
    description: String,
    cost: Number,
    technician: String
  }]
});

// Inventory Schema
const inventorySchema = new mongoose.Schema({
  item: String,
  category: { type: String, enum: ['Feed', 'Medicine', 'Equipment', 'Other'] },
  quantity: Number,
  unit: String,
  lastRestock: Date,
  expiryDate: Date,
  usageRate: Number, // items per day
  alertThreshold: Number
});