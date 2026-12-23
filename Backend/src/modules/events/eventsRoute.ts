import express from 'express';
import { authMiddleware } from '../../middleware/authMiddleware';
const router = express.Router();

import {createEvent, getAllEvents} from './eventsController';
import { isOrganizer } from '../auth/roles';

router.post('/createEvent', authMiddleware, isOrganizer, createEvent);
router.get('/getAllEvents',getAllEvents);


export default router;
