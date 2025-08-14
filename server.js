import express from "express";
import rolesRoutes from "./routes/roles.js";
import usuariosRoutes from "./routes/usuarios.js";
import restaurantTableRoutes from "./routes/restaurantTableRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import orderDetailRoutes from "./routes/orderDetailRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import printerRoutes from "./routes/printerRoutes.js";
import activityLogRoutes from "./routes/activityLogRoutes.js";
import cors from "cors";

const app = express();

// Configuración de CORS
app.use(cors({
    origin: "http://localhost:4200", // Angular local
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/roles", rolesRoutes);
app.use("/api/users", usuariosRoutes);
app.use("/api/tables", restaurantTableRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/order-details", orderDetailRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/printers", printerRoutes);
app.use("/api/activity-logs", activityLogRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
