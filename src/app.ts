// imports
import express, { Application } from "express";
import mongoose from "mongoose";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import bodyParser from "body-parser";
import appliances from './controllers/appliances.controller.js';

const app: Application = express();
app.use(express.json());

const db: string = process.env.DB || '';

mongoose.connect(db,  {})
    .then((res) => console.log('Connected to MongoDB'))
    .catch((err) => console.log(`Connection Error: ${err}`));

const swaggerSpec = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Appliance API',
            version: '1.0.0'
        }
    },
    apis: ['./dist/controllers/*.js']
};

const openApiSpecs = swaggerJSDoc(swaggerSpec);
app.use('/api-docs', swaggerUi.serve,  swaggerUi.setup(openApiSpecs));

app.use('/api/v1/appliances', appliances);

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Express running on port ` + port);
});
