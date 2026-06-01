require("dotenv").config();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const authRoutes =
  require("./routes/authRoutes");

const taskRoutes =
  require("./routes/taskRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/v1/auth",
  authRoutes
);

app.use(
  "/api/v1/tasks",
  taskRoutes
);

app.use(errorHandler);

const PORT =
  process.env.PORT || 5000;

  app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.listen(PORT, () =>
  console.log(
    `Server Running On ${PORT}`
  )
);