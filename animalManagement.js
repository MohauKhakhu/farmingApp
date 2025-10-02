// Sample Cow Schema
const cowSchema = new mongoose.Schema({
  id: { type: String, unique: true, required: true }, // Custom ID like FARM-001
  breed: { type: String, required: true },
  dateOfBirth: Date,
  gender: { type: String, enum: ['Male', 'Female'] },
  status: { type: String, enum: ['Active', 'Sold', 'Deceased', 'Transferred'] },
  parentId: String, // For lineage tracking
  healthRecords: [{
    date: Date,
    type: { type: String, enum: ['Vaccination', 'Treatment', 'Checkup'] },
    description: String,
    vet: String,
    nextDueDate: Date
  }],
  breedingRecords: [{
    breedingDate: Date,
    expectedCalvingDate: Date,
    actualCalvingDate: Date,
    calfId: String,
    success: Boolean
  }],
  milkProduction: [{
    date: Date,
    amount: Number, // in liters
    time: String // morning/evening
  }],
  feedingLogs: [{
    date: Date,
    feedType: String,
    amount: Number,
    employee: String // ID of employee who fed
  }]
});