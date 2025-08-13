import path from "path";
import appointmentRoutes from "./routes/appointment.js";
import vitalRoutes from "./routes/vital.js";
import reportRoutes from "./routes/report.js";

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/appointment", appointmentRoutes);
app.use("/api/vitals", vitalRoutes);
app.use("/api/reports", reportRoutes);
app.use("/uploads", express.static("uploads"));
