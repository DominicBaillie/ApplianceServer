// imports
import express, { Request, Response, Router } from "express";
import Appliance from "../models/appliance.model.js";

// Router to map url requests
const router: Router = express.Router();

/**
 * @swagger
 * /api/v1/appliances:
 *   get:
 *     tags:
 *     - Appliance
 *     summary: Retrieve all appliances
 *     responses:
 *       200:
 *         description: A list of appliances
 *       404:
 *         description: No appliances found
 */

// Get all documents from Mongo
router.get('/', async (req: Request, res: Response) => {
    const appliances = await Appliance.find();

    return (appliances.length)
    ? res.status(200).json(appliances)
    : res.status(404).json({ err: 'Appliances not found' });
});

/**
 * @swagger
 * /api/v1/appliances/{id}:
 *   get:
 *     tags:
 *     - Appliance
 *     summary: Find appliance by id
 *     parameters:
 *       - name: id
 *         in: path
 *         schema:
 *         type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Returns selected appliance
 *       404:
 *         description: Not Found
 */

// ID specific get, uses appliance ID
router.get('/:applianceID', async (req: Request, res: Response) => {
    const appliance = await Appliance.findOne({applianceID: Number(req.params.applianceID)});

    return (appliance) 
        ? res.status(200).json(appliance)
        : res.status(404).json({ err: 'Appliance Not Found' });
});

/**
 * @swagger
 * /api/v1/appliances:
 *   post:
 *     tags:
 *     - Appliance
 *     summary: add new appliance from POST body
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               applianceId:
 *                  type: number
 *                  required: true
 *                  unique: true
 *               name:
 *                 type: string
 *                 required: true
 *               brand:
 *                 type: string
 *                 min: 3
 *               desc:
 *                  type: string
 *                  min: 10
 *               date:
 *                 type: date
 *                 default: Date.now
 *     responses:
 *       201:
 *         description: Appliance added
 *       400:
 *         description: Bad request
 */

// Add new doc
router.post('/', async (req: Request, res: Response) => {
    return req.body
        ? Appliance.create(req.body)
            .then(appliance => res.status(201).json(appliance))
        : res.status(400).json({ err: 'Invalid Request Body' });
});

/**
 * @swagger
 * /api/v1/appliance/{id}:
 *   put:
 *     tags:
 *     - Appliance
 *     summary: updated selected appliances from request body
 *     parameters:
 *       - name: applianceID
 *         in: path
 *         schema:
 *         type: string
 *         required: true
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                  type: number
 *                  required: true
 *                  unique: true
 *               name:
 *                 type: string
 *                 required: true
 *               brand:
 *                 type: string
 *                 min: 3
 *               desc:
 *                  type: string
 *                  min: 10
 *               date:
 *                 type: date
 *                 default: Date.now
 *     responses:
 *       204:
 *         description: Appliance updated
 *       400:
 *         description: Bad request
 *       404:
 *         description: Not found
 */

// Updater
router.put('/:applianceID', async (req: Request,  res: Response) => {
    // Find ID
    const appliance = await Appliance.findOne({applianceID: Number(req.params.applianceID)});

    return appliance
        ? (appliance.set(req.body), await appliance.save(), res.status(204).json({ msg: 'Appliance Updated' }))
        : res.status(404).json({ err: 'Appliance Not Found' }); 
    });

/**
 * @swagger
 * /api/v1/appliances/{id}:
 *   delete:
 *     tags:
 *     - Appliance
 *     summary: Delete selected appliances
 *     properties:
 *               applianceID:
 *                  type: number
 *                  required: true
 *                  unique: true
 *               name:
 *                 type: string
 *                 required: true
 *               brand:
 *                 type: string
 *                 min: 3
 *               desc:
 *                  type: string
 *                  min: 10
 *               date:
 *                 type: date
 *                 default: Date.now
 *     responses:
 *       204:
 *         description: Deletes selected appliances
 *       404:
 *         description: Not Found
 */

// Deleter
router.delete('/:applianceID', async (req: Request, res: Response) => {
    const appliance = await Appliance.findOne({applianceID: Number(req.params.applianceID)});
    return (appliance)
        ? (await appliance.deleteOne({ applianceID: req.params.applianceID }), res.status(204).json({ msg: 'Appliance Deleted' }))
        : res.status(404).json({ err: 'Appliance Not Found' });
});

router.post('/:id/details', async (req: Request, res: Response) => {
    const appliance = await Appliance.findOne({ applianceID: Number(req.params.id) });
    return (appliance)
        ? (appliance.details = req.body.details, await appliance.save(), res.status(201).json(appliance))
        : res.status(404).json({ err: 'Appliance Not Found' });
});

export default router;