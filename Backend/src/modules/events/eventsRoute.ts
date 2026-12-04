import express from 'express';
const router = express.Router();

import {createEvent, getAllEvents} from './eventsController';

router.post('/createEvent', createEvent);
router.get('/getAllEvents', getAllEvents);

export default router;
