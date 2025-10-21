const mongoose = require('mongoose')


const systemStatSchema = new mongoose.Schema({
  cpuUsage: { type: Number ,required:true},
  memoryUsage: { type: Number ,required:true},
  activeSessions: { type: Number ,required: true },
  timestamp: { type: Date, default: Date.now }
});



const SystemStat =  mongoose.model('systemStatSchema' , systemStatSchema)

module.exports = {SystemStat}