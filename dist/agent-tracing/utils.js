"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendDataToRobonito = sendDataToRobonito;
const axios_1 = __importDefault(require("axios"));
const database_1 = require("./database");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
async function sendDataToRobonito(workflowId) {
    const data = workflowId
        ? database_1.traceStore.getWorkflow(workflowId)
        : database_1.traceStore.getWorkflow();
    const url = process.env.ROBONITO_URL || "http://localhost:3001/add-data";
    try {
        const response = await axios_1.default.post(url, data);
        console.log("Data sent successfully:", response.status);
    }
    catch (error) {
        console.error("Unable to send the data:", error.message || error);
    }
}
