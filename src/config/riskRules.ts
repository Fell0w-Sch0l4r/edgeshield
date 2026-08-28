import { RiskRule } from "../types/events";

export const riskRules: RiskRule[] = [
    {
        name: "Suspicious path",
        score: 40,
        check: (event) => {
            const path = event.path.toLowerCase().split("/");
            return path.includes("admin") || path.includes(".env");
        },
    },
    {
        name: "Suspicious user agent",
        score: 30,
        check: (event) =>
            event.userAgent.toLowerCase().includes("curl") ||
            event.userAgent.toLowerCase().includes("sqlmap"),
    },
    {
        name: "Dangerous HTTP Method",
        score: 20,
        check: (event) => event.method.toLowerCase() === "delete",
    },
];