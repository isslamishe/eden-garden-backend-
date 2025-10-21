const mongoose = require('mongoose')

const knowledgeLogSchema = new mongoose.Schema({
  query: { type: String, required: true },
  ragResults: { type: Object },
  faissQuery: { type: Object },
  timestamp: { type: Date, default: Date.now }
});

const knowledgeLog =  mongoose.model("KnowledgeLog", knowledgeLogSchema);

module.exports = {knowledgeLog}
